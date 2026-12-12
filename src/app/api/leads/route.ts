import { NextResponse } from "next/server";
import type {
  AcademyInterestLevel,
  AcademyLeadPayload,
  AcademySchedulePreference,
} from "@/components/LashLeadForm";

const VALID_LEVELS: Record<AcademyInterestLevel, string> = {
  desde_cero: "Curso Inicial desde cero",
  perfeccionamiento: "Perfeccionamiento y Retención",
  informacion_general: "Información general",
};

const VALID_SCHEDULES: Record<AcademySchedulePreference, string> = {
  proximas_fechas: "Próximas fechas disponibles",
  entre_semana: "Horario entre semana",
  fin_de_semana: "Horario de fin de semana / sabatino",
};

function sanitizeText(value: unknown, maxLength = 160): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLength);
}

function sanitizeHandoffObject(
  input: unknown
): Record<string, string> | undefined {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return undefined;
  }
  const clean: Record<string, string> = {};
  for (const [key, val] of Object.entries(input as Record<string, unknown>)) {
    const safeKey = sanitizeText(key, 48);
    const safeVal = sanitizeText(val, 240);
    if (safeKey && safeVal) {
      clean[safeKey] = safeVal;
    }
  }
  return Object.keys(clean).length > 0 ? clean : undefined;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AcademyLeadPayload> & {
      notas_handoff?: Record<string, unknown>;
    };

    const nombre = sanitizeText(body.nombre, 100);
    const whatsapp =
      typeof body.whatsapp === "string"
        ? body.whatsapp.replace(/\D/g, "")
        : "";

    if (nombre.length < 2 || whatsapp.length !== 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Ingresa un nombre válido y un WhatsApp de 10 dígitos.",
        },
        { status: 400 }
      );
    }

    const nivel: AcademyInterestLevel =
      body.nivel && body.nivel in VALID_LEVELS ? body.nivel : "desde_cero";

    const disponibilidad: AcademySchedulePreference =
      body.disponibilidad && body.disponibilidad in VALID_SCHEDULES
        ? body.disponibilidad
        : "proximas_fechas";

    const origen = sanitizeText(body.origen, 80) || "justlash_academia_cdmx_v1";

    const nivelLabel = VALID_LEVELS[nivel];
    const disponibilidadLabel = VALID_SCHEDULES[disponibilidad];

    const resumenWhatsApp = [
      `Hola asesora académica de Just Lash CDMX, soy ${nombre}.`,
      `Me gustaría recibir el temario PDF, el desglose del kit profesional y las próximas fechas disponibles.`,
      `Nivel de interés: ${nivelLabel}.`,
      `Preferencia de horario: ${disponibilidadLabel}.`,
      whatsapp !== "0000000000" ? `Mi WhatsApp: ${whatsapp}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const sanitizedContext = sanitizeHandoffObject(body.notas_handoff);

    const notasHandoff: Record<string, unknown> = {
      nombre,
      nivel: nivelLabel,
      disponibilidad: disponibilidadLabel,
      sede: "Metro Balbuena, Venustiano Carranza, CDMX",
      canal_siguiente_paso:
        "WhatsApp — Enviar temario PDF, desglose del kit y fechas abiertas",
      resumen_whatsapp: resumenWhatsApp,
      ...(sanitizedContext ? { contexto_orientacion: sanitizedContext } : {}),
    };

    const leadRecord = {
      nombre,
      whatsapp,
      nivel,
      disponibilidad,
      origen,
      notas_handoff: notasHandoff,
    };

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseTable =
      process.env.SUPABASE_LEADS_TABLE?.trim() || "justlash_academia_leads";

    if (supabaseUrl && supabaseKey) {
      const sbRes = await fetch(
        `${supabaseUrl.replace(/\/$/, "")}/rest/v1/${supabaseTable}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            Prefer: "return=representation",
          },
          body: JSON.stringify(leadRecord),
        }
      );

      if (!sbRes.ok) {
        const errText = await sbRes.text();
        console.error("Supabase insert error:", errText);
        return NextResponse.json(
          {
            ok: false,
            error: "No se pudo guardar tu solicitud en este momento.",
          },
          { status: 502 }
        );
      }
    }

    const webhookUrl = process.env.LEADS_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...leadRecord,
            createdAt: new Date().toISOString(),
          }),
        });
      } catch (webhookError) {
        console.error("Leads webhook error:", webhookError);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        lead: leadRecord,
        resumen_whatsapp: resumenWhatsApp,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "No se pudo procesar la solicitud." },
      { status: 500 }
    );
  }
}
