"use client";

import { useState } from "react";

type Question = {
  nom: string;
  initiales: string;
  quand: string;
  texte: string;
  reponse?: string;
};

const onglets = ["Questions (12)", "Description", "Ressources (2)", "Mes notes"];

export default function OngletsLecon({ questions }: { questions: Question[] }) {
  const [actif, setActif] = useState(0);

  return (
    <>
      <div
        role="tablist"
        aria-label="Contenu de la leçon"
        className="flex gap-7 overflow-x-auto border-b border-gray-200"
      >
        {onglets.map((o, i) => (
          <button
            key={o}
            type="button"
            role="tab"
            aria-selected={actif === i}
            onClick={() => setActif(i)}
            className={`inline-flex min-h-12 items-center border-b-[3px] text-[15px] font-semibold whitespace-nowrap ${
              actif === i ? "border-brand text-gray-900" : "border-transparent text-gray-600"
            }`}
          >
            {o}
          </button>
        ))}
      </div>

      {actif === 0 && (
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3">
            <span className="flex size-9 flex-none items-center justify-center rounded-full bg-[#fff1d6] text-[13px] font-bold text-[#7a4a00]">
              FS
            </span>
            <label className="flex flex-1 flex-col gap-1.5">
              <span className="sr-only">Poser une question</span>
              <input
                placeholder="Pose ta question au formateur…"
                className="h-11 border-0 border-b border-gray-300 text-[15px] outline-none focus:border-brand"
              />
            </label>
          </div>

          {questions.map((q) => (
            <div key={q.texte} className="flex gap-3">
              <span className="flex size-9 flex-none items-center justify-center rounded-full bg-gray-100 text-[13px] font-bold text-gray-700">
                {q.initiales}
              </span>
              <div className="flex flex-1 flex-col gap-1.5">
                <p className="text-sm">
                  <strong>{q.nom}</strong>{" "}
                  <span className="text-gray-500">· {q.quand}</span>
                </p>
                <p className="text-[15px] leading-normal">{q.texte}</p>
                {q.reponse && (
                  <div className="mt-1.5 flex flex-col gap-1 rounded-xl bg-[#f2faf7] px-3.5 py-3">
                    <p className="text-[13px] font-bold text-brand">Réponse du formateur</p>
                    <p className="text-sm leading-normal text-gray-700">{q.reponse}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {actif === 1 && (
        <p className="text-[15px] leading-relaxed text-gray-700">
          Dans cette leçon, tu crées ta première page web : tu écris le code
          HTML, tu l’enregistres et tu l’ouvres dans ton navigateur.
        </p>
      )}

      {actif === 2 && (
        <div className="flex flex-col gap-2.5">
          {["Fiche-memo-HTML.pdf", "Modele-premiere-page.html"].map((n) => (
            <div key={n} className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 px-4 py-3 text-sm">
              <span className="font-medium">{n}</span>
              <span className="font-semibold text-brand">Télécharger</span>
            </div>
          ))}
        </div>
      )}

      {actif === 3 && (
        <textarea
          placeholder="Écris tes notes sur cette leçon…"
          rows={6}
          className="w-full rounded-xl border border-gray-300 p-3.5 text-[15px] outline-none focus:border-brand"
        />
      )}
    </>
  );
}