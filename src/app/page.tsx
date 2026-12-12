import type { Metadata } from "next";
import { LashLeadForm } from "@/components/LashLeadForm";
import { LashQualifierWidget } from "@/components/LashQualifierWidget";

export const metadata: Metadata = {
  title:
    "Just Lash CDMX · Cursos Presenciales de Extensiones de Pestañas (Metro Balbuena)",
  description:
    "Inicia o profesionaliza tu carrera en extensiones de pestañas con práctica presencial guiada en CDMX, a media cuadra de Metro Balbuena. ~10 años de trayectoria y ~4,000 alumnas graduadas. Solicita el temario PDF.",
  openGraph: {
    title:
      "Just Lash CDMX · Academia Presencial de Extensiones de Pestañas",
    description:
      "Capacitación presencial en Ciudad de México (Metro Balbuena) con práctica supervisada, kit profesional según modalidad y seguimiento post-curso.",
    locale: "es_MX",
    type: "website",
  },
};

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5215645993819";

const FRICTIONS = [
  {
    code: "Fricción 01 · Práctica",
    title: "Cursos saturados donde no practicas con modelo real",
    description:
      "En grupos masivos terminas viendo diapositivas o practicando solo en esponja, sin corrección presencial de postura, aislamiento y colocación.",
  },
  {
    code: "Fricción 02 · Seguimiento",
    title: "Falta de acompañamiento después de clase",
    description:
      "Cuando aparece un problema real de retención, humedad o comportamiento del adhesivo con tus primeras clientas, no cuentas con respaldo docente.",
  },
  {
    code: "Fricción 03 · Claridad",
    title: "Dudas sobre experiencia previa y material incluido",
    description:
      "Antes de inscribirte necesitas saber con certeza si puedes empezar desde cero y qué herramientas incluye tu kit sin gastos sorpresa.",
  },
] as const;

const MECHANISM_STEPS = [
  {
    step: "01",
    title: "Solicitas tu temario PDF y fechas abiertas",
    description:
      "Registras tus datos y el nivel que te interesa para recibir el programa completo y el desglose del kit profesional.",
  },
  {
    step: "02",
    title: "Asesoría académica por WhatsApp",
    description:
      "Una asesora de Just Lash CDMX te orienta entre Básico o Perfeccionamiento y resuelve tus dudas sobre el kit y apartado.",
  },
  {
    step: "03",
    title: "Capacitación presencial en CDMX y acompañamiento posterior",
    description:
      "Practicas de forma guiada en nuestra academia a media cuadra de Metro Balbuena y mantienes seguimiento académico al concluir.",
  },
] as const;

const VERIFIABLE_CREDENTIALS = [
  {
    metric: "~10 años",
    title: "Trayectoria continua en el sector",
    detail:
      "Experiencia presencial enseñando técnica clásica, volumen, higiene ocular y control real de adhesivos en Ciudad de México.",
  },
  {
    metric: "~4,000",
    title: "Alumnas graduadas en aula",
    detail:
      "Formación estructurada con corrección mano a mano para que domines el aislamiento y la retención antes de atender en cabina.",
  },
  {
    metric: "500+",
    title: "Aplicaciones realizadas en estudio",
    detail:
      "Práctica respaldada por experiencia real en estudio y sede verificable a media cuadra de la estación Metro Balbuena, Venustiano Carranza, CDMX.",
  },
] as const;

const COURSE_DELIVERABLES = [
  {
    title: "Temario estructurado por módulos",
    description:
      "Técnica clásica pelo a pelo, volumen, visagismo, química básica de adhesivos y factores reales de retención en CDMX.",
  },
  {
    title: "Kit profesional incluido según modalidad",
    description:
      "Recibes el desglose exacto de pinzas, adhesivo y materiales incluidos para tu nivel antes de apartar tu lugar.",
  },
  {
    title: "Práctica presencial supervisada",
    description:
      "Entrenamiento guiado paso a paso en nuestra sede junto a Metro Balbuena para corregir postura, aislamiento y colocación.",
  },
  {
    title: "Seguimiento académico post-curso",
    description:
      "Acompañamiento posterior por WhatsApp para resolver dudas técnicas de retención o adhesivos en tus primeras aplicaciones.",
  },
] as const;

const FAQS = [
  {
    q: "¿Necesito experiencia previa?",
    a: "No necesitas experiencia previa. El curso inicial parte desde cero con anatomía ocular, higiene, aislamiento seguro y práctica presencial guiada en Ciudad de México antes de trabajar con tu primera clienta.",
  },
  {
    q: "¿El curso incluye kit profesional o tengo que comprar material aparte?",
    a: "El kit profesional se incluye según la modalidad elegida y cuentas con insumos de práctica durante la capacitación presencial. Al solicitar el temario PDF te enviamos el desglose exacto de lo que incluye tu curso.",
  },
  {
    q: "¿Dónde se imparten las clases en CDMX?",
    a: "Todas las sesiones presenciales se imparten en nuestra academia en la alcaldía Venustiano Carranza, a media cuadra de la estación Metro Balbuena, Ciudad de México, con fácil acceso en transporte público.",
  },
  {
    q: "¿Cómo aparto mi lugar y recibo el temario PDF?",
    a: "Completa el formulario de esta página con tu nombre, WhatsApp, nivel e interés de horario. Al enviar, continúas directo a WhatsApp para recibir el temario PDF, las próximas fechas abiertas y el proceso de apartado.",
  },
  {
    q: "¿Qué acompañamiento tengo al terminar el curso?",
    a: "Al concluir tu capacitación mantienes acompañamiento académico posterior por WhatsApp para resolver dudas reales de retención, elección de adhesivo, curvaturas o técnicas con tus primeras aplicaciones.",
  },
] as const;

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      name: "Just Lash · Academia de Extensiones de Pestañas CDMX",
      description:
        "Academia presencial de extensiones de pestañas en Ciudad de México, ubicada a media cuadra de Metro Balbuena, con aproximadamente 10 años de trayectoria y ~4,000 alumnas graduadas.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "A media cuadra de la estación Metro Balbuena",
        addressLocality: "Venustiano Carranza, Ciudad de México",
        addressRegion: "CDMX",
        addressCountry: "MX",
      },
      areaServed: {
        "@type": "City",
        name: "Ciudad de México",
      },
    },
    {
      "@type": "Course",
      name: "Cursos Presenciales de Extensiones de Pestañas en CDMX (Inicial y Perfeccionamiento)",
      description:
        "Capacitación presencial guiada en técnica clásica, volumen, química básica de adhesivos y retención, con kit profesional según modalidad y seguimiento post-curso en Venustiano Carranza, CDMX.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Just Lash · Academia de Extensiones de Pestañas CDMX",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        location: {
          "@type": "Place",
          name: "Academia Just Lash CDMX · Metro Balbuena",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Venustiano Carranza, Ciudad de México",
            addressRegion: "CDMX",
            addressCountry: "MX",
          },
        },
      },
      inLanguage: "es-MX",
    },
    {
      "@type": "FAQPage",
      inLanguage: "es-MX",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function JustLashAcademiaPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      {/* Navegación minimalista enfocada en conversión */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full bg-rose-700"
              aria-hidden="true"
            />
            <span className="text-sm font-bold tracking-tight text-stone-950">
              JUST LASH{" "}
              <span className="font-normal text-stone-500">ACADEMIA CDMX</span>
            </span>
          </div>
          <a
            href="#temario"
            className="text-xs font-semibold text-rose-700 transition-colors hover:text-rose-900"
          >
            Recibir temario PDF →
          </a>
        </div>
      </header>

      <main>
        {/* BLOQUE 1: ABOVE THE FOLD (Único CTA primario + micro-prueba verificable) */}
        <section className="border-b border-stone-200 bg-white px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-xs font-semibold text-rose-900">
              Academia Presencial en CDMX · A media cuadra de Metro Balbuena
            </p>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-stone-950 sm:text-5xl sm:leading-[1.12]">
              Inicia o profesionaliza tu carrera en extensiones de pestañas con
              práctica presencial guiada en CDMX
            </h1>

            <p className="mx-auto mt-6 max-w-[65ch] text-base leading-relaxed text-stone-600 sm:text-lg">
              Formación presencial dedicada exclusivamente a técnica real en
              aula: aislamiento seguro, química básica de adhesivos, retención y
              acompañamiento posterior en nuestra sede junto a Metro Balbuena.
            </p>

            <div className="mt-8 flex flex-col items-center">
              <a
                href="#temario"
                className="w-full rounded-xl bg-rose-700 px-8 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 sm:w-auto sm:text-base"
              >
                Consultar fechas y recibir temario PDF →
              </a>
              <p className="mt-4 text-xs font-medium text-stone-500">
                ~10 años de trayectoria · ~4,000 alumnas graduadas · Más de 500
                aplicaciones en estudio
              </p>
            </div>
          </div>
        </section>

        {/* BLOQUE 2: 3 FRICCIONES REALES */}
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
              Por qué muchas aspirantes dudan antes de elegir su academia
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-stone-600">
              Aprender extensiones de pestañas requiere precisión técnica y
              supervisión real; estos son los tres obstáculos más comunes al
              buscar formación presencial:
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {FRICTIONS.map((item) => (
                <article
                  key={item.code}
                  className="rounded-xl border border-stone-100 bg-stone-50 p-5"
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-rose-700">
                    {item.code}
                  </p>
                  <h3 className="mt-2 text-base font-bold text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BLOQUE 3: MECANISMO EN 3 PASOS */}
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Proceso de inscripción claro
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
              De solicitar tu temario a practicar en aula en 3 pasos
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {MECHANISM_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-rose-700 text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-stone-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* BLOQUE 4: PRUEBA SOCIAL VERIFICABLE */}
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Respaldo académico verificable
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
              Experiencia presencial comprobable en Ciudad de México
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-stone-600">
              Portal dedicado exclusivamente a formación presencial en CDMX,
              independiente de nuestra tienda de insumos.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {VERIFIABLE_CREDENTIALS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <p className="text-2xl font-extrabold tracking-tight text-rose-700">
                  {item.metric}
                </p>
                <h3 className="mt-2 text-base font-bold text-stone-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* BLOQUE 5: ENTREGABLES / ARQUITECTURA DEL CURSO */}
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="rounded-2xl border border-rose-200 bg-white p-6 sm:p-10">
            <div className="max-w-2xl">
              <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-900">
                Arquitectura del curso
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
                Qué incluye tu formación presencial en Just Lash CDMX
              </h2>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {COURSE_DELIVERABLES.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-stone-200 bg-stone-50 p-5"
                >
                  <h3 className="text-base font-bold text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-stone-200 bg-stone-50 p-6">
              <h3 className="text-sm font-bold text-stone-950">
                Orientación transparente antes de apartar tu lugar
              </h3>
              <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-stone-600">
                Primero recibes el temario completo en PDF, el desglose del kit
                profesional correspondiente a tu modalidad y las fechas abiertas
                en nuestra sede junto a Metro Balbuena. Resuelves todas tus
                dudas con una asesora académica antes de confirmar tu lugar.
              </p>
            </div>
          </div>
        </section>

        {/* BLOQUE 6: FAQ GEO (< 40 PALABRAS POR RESPUESTA) */}
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
            Preguntas frecuentes sobre la academia en CDMX
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-stone-200 bg-white p-5"
              >
                <summary className="cursor-pointer list-none text-sm font-bold text-stone-950 sm:text-base">
                  {faq.q}
                </summary>
                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-stone-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* BLOQUE 7: CAPTURA FINAL */}
        <section
          id="temario"
          className="border-t border-stone-200 bg-white px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-xl">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
                Solicita el temario PDF y próximas fechas abiertas
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Déjanos tus datos y continúa directo por WhatsApp con una
                asesora académica de Just Lash CDMX.
              </p>
            </div>

            <LashLeadForm
              whatsappBusinessNumber={WHATSAPP_NUMBER}
              trafficSource="justlash_academia_cdmx_v1"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-stone-50 px-4 py-8 text-center text-xs text-stone-500">
        <p>
          Just Lash · Academia Presencial de Extensiones de Pestañas · A media
          cuadra de Metro Balbuena, Venustiano Carranza, CDMX
        </p>
      </footer>

      {/* Orientación académica diferida (sin auto-apertura) */}
      <LashQualifierWidget whatsappBusinessNumber={WHATSAPP_NUMBER} />
    </div>
  );
}
