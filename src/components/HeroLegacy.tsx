/**
 * Previous Hero, kept as a backup. Not rendered anywhere; restore by importing
 * it in src/app/page.tsx in place of HeroEditorial.
 */
export function HeroLegacy() {
  return (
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

  );
}
