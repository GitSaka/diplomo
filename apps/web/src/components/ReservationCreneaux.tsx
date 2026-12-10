"use client";

import { useState } from "react";
import { jourCreneaux } from "@/data/exemples";

export default function ReservationCreneaux() {
  const [choix, setChoix] = useState<{ jour: string; h: string } | null>(null);

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
        {jourCreneaux.map((j) => (
          <div key={j.label} className="flex flex-col gap-2">
            <p className="pb-1 text-center text-sm font-bold">{j.label}</p>
            {j.creneaux.map((c) => {
              if (c.pris) {
                return (
                  <span
                    key={c.h}
                    className="flex min-h-11 w-full items-center justify-center rounded-xl bg-gray-100 text-sm font-semibold text-gray-500"
                  >
                    {c.h} · pris
                  </span>
                );
              }
              const selectionne = choix?.jour === j.label && choix.h === c.h;
              return (
                <button
                  key={c.h}
                  type="button"
                  onClick={() => setChoix({ jour: j.label, h: c.h })}
                  className={`flex min-h-11 w-full items-center justify-center rounded-xl border text-sm font-semibold ${
                    selectionne
                      ? "border-brand bg-brand text-white"
                      : "border-gray-300 bg-white text-gray-900 hover:border-brand"
                  }`}
                >
                  {c.h}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4">
        <p className="text-sm">
          {choix ? (
            <>
              Créneau choisi : <strong>{choix.jour} à {choix.h}</strong>
            </>
          ) : (
            "Choisis un créneau ci-dessus."
          )}
        </p>
        <button
          type="button"
          disabled={!choix}
          className="inline-flex min-h-11 items-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
        >
          Confirmer la réservation
        </button>
      </div>
    </>
  );
}