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
  leadsEndpoint?: string;
  qualifierEndpoint?: string;
}

export function LashQualifierWidget({
  whatsappBusinessNumber = "5215645993819",
  leadsEndpoint = "/api/leads",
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
        <div className="fixed bottom-4 right-4 z-40">
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Abrir orientación académica virtual de Just Lash CDMX"
            className="flex items-center gap-2.5 rounded-full border border-stone-200 bg-stone-950 px-4 py-3 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.02] hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
          >
            <span
              className="h-2 w-2 rounded-full bg-emerald-400"
              aria-hidden="true"
            />
            <span>¿Dudas sobre niveles o temario?</span>
          </button>
        </div>
      )}

      {hasOpenedOnce && (
        <LashQualifierDrawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          whatsappBusinessNumber={whatsappBusinessNumber}
          leadsEndpoint={leadsEndpoint}
          qualifierEndpoint={qualifierEndpoint}
        />
      )}
    </>
  );
}
