"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export interface QualifierHandoffCard {
  nombre: string;
  experiencia_previa: string;
  disponibilidad: string;
  canal_siguiente_paso: string;
}

interface ChatMessage {
  role: "assistant" | "user";
  content: string;
}

interface LashQualifierDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappBusinessNumber: string;
  leadsEndpoint: string;
  qualifierEndpoint: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  role: "assistant",
  content:
    "Hola, soy la asesora académica virtual de Just Lash CDMX (a media cuadra de Metro Balbuena). Te ayudo a elegir tu nivel y enviarte el temario PDF. ¿Cómo te llamas?",
};

export function LashQualifierDrawer({
  isOpen,
  onClose,
  whatsappBusinessNumber,
  leadsEndpoint,
  qualifierEndpoint,
}: LashQualifierDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [handoff, setHandoff] = useState<QualifierHandoffCard | null>(null);
  const [handoffSaved, setHandoffSaved] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, handoff, isOpen]);

  function buildWhatsAppHandoffUrl(card: QualifierHandoffCard): string {
    const text = [
      `Hola asesora académica de Just Lash CDMX, soy ${card.nombre}.`,
      `Experiencia / interés: ${card.experiencia_previa}.`,
      `Disponibilidad: ${card.disponibilidad}.`,
      `Vengo de la orientación web para recibir el temario PDF y próximas fechas.`,
    ].join(" ");

    return `https://wa.me/${whatsappBusinessNumber}?text=${encodeURIComponent(
      text
    )}`;
  }

  async function persistHandoff(card: QualifierHandoffCard) {
    try {
      const lower = card.experiencia_previa.toLowerCase();
      const nivel =
        lower.includes("perfeccion") ||
        lower.includes("volumen") ||
        lower.includes("retenci") ||
        lower.includes("ya aplico")
          ? "perfeccionamiento"
          : lower.includes("cero") || lower.includes("sin experiencia")
            ? "desde_cero"
            : "informacion_general";

      const lowerDisp = card.disponibilidad.toLowerCase();
      const disponibilidad =
        lowerDisp.includes("fin de semana") ||
        lowerDisp.includes("sabad") ||
        lowerDisp.includes("sábad") ||
        lowerDisp.includes("doming")
          ? "fin_de_semana"
          : lowerDisp.includes("entre semana") ||
              lowerDisp.includes("lunes") ||
              lowerDisp.includes("martes") ||
              lowerDisp.includes("miercoles") ||
              lowerDisp.includes("miércoles") ||
              lowerDisp.includes("jueves") ||
              lowerDisp.includes("viernes")
            ? "entre_semana"
            : "proximas_fechas";

      await fetch(leadsEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: card.nombre,
          whatsapp: "0000000000",
          nivel,
          disponibilidad,
          origen: "asesora_virtual_academia",
          notas_handoff: card,
        }),
      });
      setHandoffSaved(true);
    } catch {
      setHandoffSaved(false);
    }
  }

  async function handleSend(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setIsSending(true);

    try {
      const res = await fetch(qualifierEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = (await res.json()) as {
        reply?: string;
        handoff?: QualifierHandoffCard | null;
      };

      const replyText =
        data.reply ??
        "Para compartirte el temario PDF, el desglose del kit y las fechas abiertas, una asesora académica te atiende directo por WhatsApp.";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: replyText },
      ]);

      if (data.handoff) {
        setHandoff(data.handoff);
        await persistHandoff(data.handoff);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hubo una interrupción breve. Puedes escribirnos directamente por WhatsApp para recibir el temario PDF y las próximas fechas.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <aside
      aria-label="Asesora académica virtual de Just Lash CDMX"
      aria-hidden={!isOpen}
      className={`fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-stone-200 bg-white shadow-2xl transition-all duration-200 ease-out ${
        isOpen
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="flex items-center justify-between border-b border-stone-100 px-4 py-3">
        <div>
          <p className="text-xs font-bold text-stone-950">
            Asesora Académica Virtual
          </p>
          <p className="text-[11px] text-stone-500">
            Just Lash CDMX · Metro Balbuena
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar orientación académica"
          className="rounded-lg px-2.5 py-1 text-xs font-semibold text-stone-500 hover:bg-stone-100 hover:text-stone-900"
        >
          Cerrar
        </button>
      </div>

      <div className="max-h-72 space-y-3 overflow-y-auto px-4 py-3 text-xs leading-relaxed">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                msg.role === "user"
                  ? "bg-rose-700 text-white"
                  : "bg-stone-100 text-stone-800"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isSending && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-stone-100 px-3.5 py-2 text-stone-500">
              Escribiendo...
            </div>
          </div>
        )}

        {handoff && (
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs text-stone-800">
            <p className="font-bold text-rose-950">
              Ficha lista para asesora académica
            </p>
            <ul className="mt-1.5 space-y-1 text-[11px] text-stone-700">
              <li>
                <strong>Nombre:</strong> {handoff.nombre}
              </li>
              <li>
                <strong>Experiencia:</strong> {handoff.experiencia_previa}
              </li>
              <li>
                <strong>Disponibilidad:</strong> {handoff.disponibilidad}
              </li>
              <li>
                <strong>Siguiente paso:</strong> {handoff.canal_siguiente_paso}
              </li>
            </ul>

            <a
              href={buildWhatsAppHandoffUrl(handoff)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block w-full rounded-lg bg-rose-700 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-rose-800"
            >
              Continuar con asesora en WhatsApp →
            </a>

            {handoffSaved && (
              <p className="mt-1.5 text-center text-[10px] text-stone-500">
                Ficha registrada para tu seguimiento
              </p>
            )}
          </div>
        )}

        <div ref={listEndRef} />
      </div>

      <div className="border-t border-stone-100 p-3">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu respuesta..."
            aria-label="Mensaje para la asesora académica"
            className="min-w-0 flex-1 rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:border-rose-700 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            className="rounded-xl bg-rose-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-800 disabled:opacity-50"
          >
            Enviar
          </button>
        </form>

        <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
          <span>Orientación académica inmediata</span>
          <a
            href={`https://wa.me/${whatsappBusinessNumber}?text=${encodeURIComponent(
              "Hola asesora académica de Just Lash CDMX, me gustaría recibir el temario PDF y las próximas fechas disponibles."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-rose-700 hover:underline"
          >
            Hablar con asesora
          </a>
        </div>
      </div>
    </aside>
  );
}
