"use client";

import { useEffect, useRef, useState } from "react";

export default function MenuCompte({
  initiales,
  children,
}: {
  initiales: string;
  children: React.ReactNode;
}) {
  const [ouvert, setOuvert] = useState(false);
  const racine = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function clicDehors(e: PointerEvent) {
      if (racine.current && !racine.current.contains(e.target as Node)) {
        setOuvert(false);
      }
    }
    function touche(e: KeyboardEvent) {
      if (e.key === "Escape") setOuvert(false);
    }
    document.addEventListener("pointerdown", clicDehors);
    document.addEventListener("keydown", touche);
    return () => {
      document.removeEventListener("pointerdown", clicDehors);
      document.removeEventListener("keydown", touche);
    };
  }, []);

  return (
    <div ref={racine} className="relative">
      <button
        type="button"
        aria-label="Mon compte"
        aria-expanded={ouvert}
        onClick={() => setOuvert((o) => !o)}
        className="flex size-10 items-center justify-center rounded-full bg-[#fff1d6] text-sm font-bold text-[#7a4a00]"
      >
        {initiales}
      </button>

      <div
        onClick={() => setOuvert(false)}
        className={`absolute right-0 z-40 mt-2 w-60 max-w-[calc(100vw-2rem)] flex-col gap-0.5 rounded-2xl border border-gray-200 bg-white p-2 shadow-lg ${
          ouvert ? "flex" : "hidden"
        }`}
      >
        {children}
      </div>
    </div>
  );
}