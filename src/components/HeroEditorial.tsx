import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

type HeroEditorialProps = {
  whatsappNumber: string;
  syllabusHref?: string;
  /** Path under /public, e.g. "/hero-lashes.jpg". Placeholder shown when omitted. */
  imageSrc?: string;
  imageAlt?: string;
};

const FACTS = [
  { value: "Formación Técnica + Ruta a Certificación SEP", label: "Diploma de término incluido • Opción a Certificación SEP mediante portafolio de prácticas y evaluación técnica rigurosa (sujeta a dominio comprobado)." },
  { value: "Desde $3,500 MXN", label: "Cursos presenciales" },
  { value: "Desde $700 MXN", label: "Aplicaciones en estudio" },
  { value: "Desde $450 MXN", label: "Insumos profesionales" },
] as const;

export function HeroEditorial({
  whatsappNumber,
  syllabusHref = "/#temario",
  imageSrc,
  imageAlt = "Alumna y maestra de Just Lash Academia CDMX sostienen el diploma de término del curso",
}: HeroEditorialProps) {
  const message = encodeURIComponent(
    "Hola, quiero información de los cursos de extensiones de pestañas en Just Lash Academia CDMX.",
  );
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section
      aria-labelledby="hero-editorial-title"
      className="border-b border-stone-200 bg-[#f6f3ef] px-4 py-10 sm:px-6 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a5a44]">
            Academia presencial · Metro Balbuena, CDMX
          </p>

          <h1
            id="hero-editorial-title"
            className={`${serif.className} mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-stone-900 sm:mt-5 sm:text-5xl lg:text-[3.25rem]`}
          >
            Formación técnica en extensiones de pestañas con ruta a certificación SEP
          </h1>

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-stone-700 sm:mt-6 sm:text-lg">
            Grupos guiados en aula, a media cuadra de Metro Balbuena. Practica
            aislamiento, colocación y retención con acompañamiento de tu
            instructora, y sigue con soporte por WhatsApp al terminar.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#7a3e2b] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#62311f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a3e2b] sm:w-auto sm:text-base"
            >
              Escríbenos por WhatsApp
            </a>
            <a
              href={syllabusHref}
              className="inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-[#7a3e2b] underline decoration-[#7a3e2b]/40 underline-offset-4 transition-colors hover:decoration-[#7a3e2b] sm:w-auto sm:py-3 sm:text-base"
            >
              Ver temario y cursos
            </a>
          </div>

          <p className="mt-4 text-xs text-stone-600">
            ~10 años de trayectoria · ~4,000 alumnas graduadas
          </p>

          <dl className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-stone-300/70 bg-stone-300/70 sm:mt-8 sm:grid-cols-3">
            {FACTS.map((fact, index) => (
              <div
                key={fact.value}
                className={`bg-[#fbfaf8] px-5 py-4 ${index === 0 ? "sm:col-span-3" : ""}`}
              >
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span
                    className={`${serif.className} block text-2xl font-semibold text-stone-900`}
                  >
                    {fact.value}
                  </span>
                  <span className="mt-1 block text-xs text-stone-600">
                    {fact.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl bg-[#e7e2dc] shadow-sm ring-1 ring-stone-300/70 lg:max-w-none">
          {imageSrc ? (
            <>
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 384px, 100vw"
                className="object-cover object-top"
              />
              <p className="absolute left-3 top-3 w-fit max-w-[calc(100%-1.5rem)] rounded-full bg-stone-950/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                Entrega de diploma • Aula Metro Balbuena
              </p>
            </>
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center text-sm font-medium text-stone-600">
              [AGREGAR FOTO REAL EN /public]
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
