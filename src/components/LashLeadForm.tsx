"use client";

import { useState, type FormEvent } from "react";

export type AcademyInterestLevel =
  | "desde_cero"
  | "perfeccionamiento"
  | "informacion_general";

export type AcademySchedulePreference =
  | "proximas_fechas"
  | "entre_semana"
  | "fin_de_semana";

export interface AcademyLeadPayload {
  nombre: string;
  whatsapp: string;
  nivel: AcademyInterestLevel;
  disponibilidad: AcademySchedulePreference;
  origen: string;
}

interface LeadApiResponse {
  ok?: boolean;
  resumen_whatsapp?: string;
  error?: string;
}

interface LashLeadFormProps {
  whatsappBusinessNumber?: string;
  apiEndpoint?: string;
  trafficSource?: string;
}

const LEVEL_OPTIONS: readonly {
  value: AcademyInterestLevel;
  label: string;
  detail: string;
}[] = [
  {
    value: "desde_cero",
    label: "Curso Inicial desde cero",
    detail: "Higiene, anatomía ocular, aislamiento seguro y técnica clásica paso a paso",
  },
  {
    value: "perfeccionamiento",
    label: "Perfeccionamiento y Retención",
    detail: "Volumen, química básica de adhesivos, control de retención y precisión",
  },
  {
    value: "informacion_general",
    label: "Información general",
    detail: "Quiero recibir el temario PDF y orientación para elegir el nivel ideal",
  },
];

const SCHEDULE_OPTIONS: readonly {
  value: AcademySchedulePreference;
  label: string;
}[] = [
  { value: "proximas_fechas", label: "Próximas fechas disponibles" },
  { value: "entre_semana", label: "Horario entre semana" },
  { value: "fin_de_semana", label: "Horario de fin de semana / sabatino" },
];

export function LashLeadForm({
  whatsappBusinessNumber = "5215645993819",
  apiEndpoint = "/api/leads",
  trafficSource = "justlash_academia_cdmx",
}: LashLeadFormProps) {
  const [nombre, setNombre] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [nivel, setNivel] = useState<AcademyInterestLevel>("desde_cero");
  const [disponibilidad, setDisponibilidad] =
    useState<AcademySchedulePreference>("proximas_fechas");

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    payload: AcademyLeadPayload;
    resumenWhatsApp: string;
  } | null>(null);

  function cleanPhone(raw: string): string {
    return raw.replace(/\D/g, "");
  }

  function buildFallbackSummary(payload: AcademyLeadPayload): string {
    const nivelLabel =
      LEVEL_OPTIONS.find((o) => o.value === payload.nivel)?.label ??
      payload.nivel;
    const horarioLabel =
      SCHEDULE_OPTIONS.find((o) => o.value === payload.disponibilidad)?.label ??
      payload.disponibilidad;

    return [
      `Hola asesora académica de Just Lash CDMX, soy ${payload.nombre}.`,
      `Me gustaría recibir el temario en PDF, desglose del kit profesional y próximas fechas abiertas.`,
      `Nivel de interés: ${nivelLabel}.`,
      `Preferencia de horario: ${horarioLabel}.`,
      `Mi WhatsApp: ${payload.whatsapp}.`,
    ].join(" ");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedName = nombre.trim();
    const digits = cleanPhone(whatsapp);

    if (trimmedName.length < 2) {
      setError("Ingresa tu nombre para preparar el temario PDF.");
      return;
    }

    if (digits.length !== 10) {
      setError("Ingresa un número de WhatsApp válido a 10 dígitos.");
      return;
    }

    const payload: AcademyLeadPayload = {
      nombre: trimmedName,
      whatsapp: digits,
      nivel,
      disponibilidad,
      origen: trafficSource,
    };

    setIsSubmitting(true);

    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as LeadApiResponse;

      if (!response.ok) {
        setError(
          data.error ?? "No se pudo registrar tu solicitud. Intenta de nuevo."
        );
        return;
      }

      setSubmitted({
        payload,
        resumenWhatsApp:
          data.resumen_whatsapp ?? buildFallbackSummary(payload),
      });
    } catch {
      setSubmitted({
        payload,
        resumenWhatsApp: buildFallbackSummary(payload),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    const waUrl = `https://wa.me/${whatsappBusinessNumber}?text=${encodeURIComponent(
      submitted.resumenWhatsApp
    )}`;

    return (
      <div
        className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <span aria-hidden="true">✓</span> Solicitud registrada
        </div>

        <h3 className="mt-4 text-xl font-bold text-stone-950">
          Listo, {submitted.payload.nombre}. Tu ficha académica está preparada.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-600">
          Una asesora académica de Just Lash CDMX te compartirá el temario
          completo en PDF, el desglose del kit profesional y las próximas fechas
          disponibles al{" "}
          <strong className="font-semibold text-stone-900">
            {submitted.payload.whatsapp}
          </strong>
          .
        </p>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex w-full items-center justify-center rounded-xl bg-rose-700 px-6 py-4 text-center text-sm font-semibold text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
        >
          Abrir WhatsApp y recibir temario PDF ahora →
        </a>

        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-4 w-full text-center text-xs font-medium text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline"
        >
          Corregir datos de contacto
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="text-lg font-bold text-stone-950">
        Recibe el temario PDF y próximas fechas en CDMX
      </h3>
      <p className="mt-1 text-sm text-stone-600">
        Completa estos 4 datos breves para que nuestra asesora académica te
        envíe el programa por WhatsApp.
      </p>

      {error && (
        <div
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="academia-nombre"
              className="block text-xs font-semibold text-stone-800"
            >
              Tu nombre
            </label>
            <input
              id="academia-nombre"
              name="nombre"
              type="text"
              autoComplete="given-name"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Mariana López"
              className="mt-1.5 block w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/20"
            />
          </div>

          <div>
            <label
              htmlFor="academia-whatsapp"
              className="block text-xs font-semibold text-stone-800"
            >
              WhatsApp (10 dígitos)
            </label>
            <input
              id="academia-whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={14}
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Ej. 55 1234 5678"
              className="mt-1.5 block w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/20"
            />
          </div>
        </div>

        <fieldset>
          <legend className="block text-xs font-semibold text-stone-800">
            Nivel de interés
          </legend>
          <div className="mt-2 grid gap-2.5">
            {LEVEL_OPTIONS.map((option) => {
              const selected = nivel === option.value;
              return (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                    selected
                      ? "border-rose-700 bg-rose-50/70"
                      : "border-stone-200 hover:border-stone-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="nivel"
                    value={option.value}
                    checked={selected}
                    onChange={() => setNivel(option.value)}
                    className="mt-0.5 h-4 w-4 accent-rose-700"
                  />
                  <span>
                    <span className="block text-xs font-semibold text-stone-900">
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-stone-600">
                      {option.detail}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="academia-disponibilidad"
            className="block text-xs font-semibold text-stone-800"
          >
            Horario o fecha preferida
          </label>
          <select
            id="academia-disponibilidad"
            name="disponibilidad"
            value={disponibilidad}
            onChange={(e) =>
              setDisponibilidad(e.target.value as AcademySchedulePreference)
            }
            className="mt-1.5 block w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/20"
          >
            {SCHEDULE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full rounded-xl bg-rose-700 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
      >
        {isSubmitting
          ? "Preparando tu ficha..."
          : "Recibir temario PDF y fechas por WhatsApp →"}
      </button>

      <p className="mt-3 text-center text-xs text-stone-500">
        Tus datos se usan solo para enviarte el temario y fechas disponibles ·
        Sin spam
      </p>
    </form>
  );
}
