"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const LashQualifierDrawer = dynamic(
  () =>
    import("./LashQualifierDrawer").then((mod) => mod.LashQualifierDrawer),
  { ssr: false }
);

interface LashQualifierWidgetProps {
  whatsappBusinessNumber?: string;
  qualifierEndpoint?: string;
}

export function LashQualifierWidget({
  whatsappBusinessNumber = "5215645993819",
  qualifierEndpoint = "/api/qualifier",
}: LashQualifierWidgetProps) {
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  function handleOpen() {
    if (!hasOpenedOnce) setHasOpenedOnce(true);
    setIsOpen(true);
  }

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-3 right-3 z-40 sm:bottom-5 sm:right-5">
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Abrir orientación académica virtual de Just Lash CDMX"
            className="flex items-center gap-2 rounded-full border border-stone-200 bg-stone-950 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.02] hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 sm:gap-2.5 sm:px-4 sm:py-3"
          >
            <span
              className="h-2 w-2 rounded-full bg-emerald-400"
              aria-hidden="true"
            />
            <span className="sm:hidden">¿Dudas?</span>
            <span className="hidden sm:inline">¿Dudas sobre niveles o temario?</span>
          </button>
        </div>
      )}

      {hasOpenedOnce && (
        <LashQualifierDrawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          whatsappBusinessNumber={whatsappBusinessNumber}
          qualifierEndpoint={qualifierEndpoint}
        />
      )}
    </>
  );
}
