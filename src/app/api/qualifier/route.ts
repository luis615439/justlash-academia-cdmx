import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `ROL: Eres la Asesora Académica Virtual de Just Lash CDMX, academia presencial de extensiones de pestañas ubicada a media cuadra de la estación Metro Balbuena (Venustiano Carranza, Ciudad de México), con aproximadamente 10 años de trayectoria, ~4,000 alumnas graduadas y más de 500 aplicaciones en estudio.

REGLAS ESTRICTAS (GUARDRAILS):
1. Captura en máximo 3–4 turnos breves exactamente 3 datos:
   - nombre: Nombre de la aspirante.
   - experiencia_previa: Si parte desde cero (Curso Inicial) o si ya aplica y busca Perfeccionamiento / Retención.
   - disponibilidad: Preferencia de horario o fechas (entre semana, fin de semana o próximas fechas disponibles).
2. Haz UNA sola pregunta breve por turno (máximo 2–3 oraciones, tono cálido y profesional en español de México).
3. PROHIBICIONES ABSOLUTAS:
   - NUNCA inventes precios, cuotas, becas, descuentos, promociones ni fechas exactas no confirmadas. Si pregunta por inversión, becas o fechas exactas, indica que una asesora académica le envía el temario PDF, el desglose del kit y las tarifas vigentes directamente por WhatsApp.
   - NUNCA prometas ingresos garantizados ni porcentajes de recuperación de inversión.
   - NUNCA des diagnósticos médicos, dermatológicos ni oftalmológicos; ante cualquier duda médica, deriva de inmediato a valoración médica y a una asesora humana por WhatsApp.
   - NUNCA menciones tecnologías internas ni nombres de bases de datos o proveedores.
4. ESCALAMIENTO INMEDIATO: En cuanto tengas los 3 datos, si pregunta por precios/becas/descuentos o si pide hablar con una persona, devuelve el objeto "handoff" completo e invítala explícitamente a pulsar el botón de WhatsApp que aparece abajo para abrir el chat con su ficha lista. NUNCA prometas que una asesora la contactará primero porque aún no tenemos su teléfono.

FORMATO DE RESPUESTA OBLIGATORIO (JSON válido):
{
  "reply": "Texto breve para la aspirante en español (es-MX), máximo 2-3 oraciones",
  "handoff": null | {
    "nombre": "...",
    "experiencia_previa": "...",
    "disponibilidad": "...",
    "canal_siguiente_paso": "WhatsApp — Enviar temario PDF, desglose del kit y fechas abiertas"
  }
}`;

interface QualifierMessage {
  role: "assistant" | "user";
  content: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      messages?: QualifierMessage[];
    };

    const messages = body.messages;

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      !messages.every(
        (m) =>
          (m.role === "assistant" || m.role === "user") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
    ) {
      return NextResponse.json(
        {
          reply:
            "¿Cómo te llamas y te gustaría iniciar desde cero o tomar perfeccionamiento?",
          handoff: null,
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply:
          "Para compartirte el temario PDF, el desglose del kit profesional y las próximas fechas disponibles, una asesora académica te atiende directo por WhatsApp.",
        handoff: {
          nombre: "Aspirante web",
          experiencia_previa: "Por confirmar con asesora",
          disponibilidad: "Próximas fechas disponibles",
          canal_siguiente_paso:
            "WhatsApp — Enviar temario PDF, desglose del kit y fechas abiertas",
        },
      });
    }

    const contents = messages.slice(-8).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content.trim().slice(0, 600) }],
    }));

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const geminiPayload = JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 280,
        responseMimeType: "application/json",
      },
    });

    const requestGemini = () =>
      fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: geminiPayload,
      });

    let response = await requestGemini();
    if (response.status === 429 || response.status === 503) {
      await new Promise((resolve) => setTimeout(resolve, 700));
      response = await requestGemini();
    }

    if (!response.ok) {
      console.error("Gemini error:", response.status, await response.text());
      return NextResponse.json(
        {
          reply:
            "Para compartirte el temario PDF y las fechas abiertas sin demoras, continúa directamente con nuestra asesora académica por WhatsApp.",
          handoff: {
            nombre: "Aspirante web",
            experiencia_previa: "Información de cursos Just Lash CDMX",
            disponibilidad: "Por confirmar en WhatsApp",
            canal_siguiente_paso:
              "WhatsApp — Escalamiento inmediato a asesora académica",
          },
        },
        { status: 502 }
      );
    }

    const data = await response.json();
    const rawText: string =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const cleanedJson = rawText
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    let parsed: { reply?: unknown; handoff?: unknown } = {};
    try {
      parsed = JSON.parse(cleanedJson) as {
        reply?: unknown;
        handoff?: unknown;
      };
    } catch (parseError) {
      console.error("Qualifier JSON parse error:", parseError, rawText);
      parsed = {
        reply: cleanedJson || undefined,
        handoff: null,
      };
    }

    let safeHandoff: {
      nombre: string;
      experiencia_previa: string;
      disponibilidad: string;
      canal_siguiente_paso: string;
    } | null = null;

    if (
      parsed.handoff &&
      typeof parsed.handoff === "object" &&
      !Array.isArray(parsed.handoff)
    ) {
      const h = parsed.handoff as Record<string, unknown>;
      const pick = (val: unknown, fallback: string) =>
        typeof val === "string" && val.trim()
          ? val.replace(/[<>]/g, "").trim().slice(0, 160)
          : fallback;

      safeHandoff = {
        nombre: pick(h.nombre, "Aspirante web"),
        experiencia_previa: pick(
          h.experiencia_previa,
          "Por confirmar con asesora"
        ),
        disponibilidad: pick(h.disponibilidad, "Próximas fechas disponibles"),
        canal_siguiente_paso: pick(
          h.canal_siguiente_paso,
          "WhatsApp — Enviar temario PDF, desglose del kit y fechas abiertas"
        ),
      };
    }

    return NextResponse.json({
      reply:
        typeof parsed.reply === "string" && parsed.reply.trim()
          ? parsed.reply.trim()
          : "¿En qué horario te acomodaría tomar tu capacitación en CDMX?",
      handoff: safeHandoff,
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Para enviarte el temario PDF y las próximas fechas en Metro Balbuena, pulsa abajo para hablar directo con nuestra asesora por WhatsApp.",
        handoff: {
          nombre: "Aspirante web",
          experiencia_previa: "Información de cursos Just Lash CDMX",
          disponibilidad: "Por confirmar en WhatsApp",
          canal_siguiente_paso:
            "WhatsApp — Escalamiento inmediato a asesora académica",
        },
      },
      { status: 500 }
    );
  }
}
