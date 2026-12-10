"use client";

import Link from "next/link";
import { useState } from "react";
import { maBibliotheque, type ElementBibliotheque } from "@/data/exemples";

type Filtre = "en-cours" | "pret" | "terminee" | "favoris";

function libelle(e: ElementBibliotheque) {
  if (e.etat === "pret") return "Examen débloqué";
  if (e.etat === "terminee") return "Terminée";
  return `${e.progression} % terminé`;
}

export default function BibliothequeContenu() {
  const [filtre, setFiltre] = useState<Filtre>("en-cours");

  const compte = (etat: ElementBibliotheque["etat"]) =>
    maBibliotheque.filter((e) => e.etat === etat).length;

  const onglets: { id: Filtre; texte: string }[] = [
    { id: "en-cours", texte: `En cours (${compte("en-cours")})` },
    { id: "pret", texte: `Prêtes pour l’examen (${compte("pret")})` },
    { id: "terminee", texte: `Terminées (${compte("terminee")})` },
    { id: "favoris", texte: "Favoris" },
  ];

  const liste = maBibliotheque.filter((e) =>
    filtre === "favoris" ? e.favori : e.etat === filtre
  );

  return (
    <>
      <div className="flex gap-2.5 overflow-x-auto">
        {onglets.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setFiltre(o.id)}
            className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold whitespace-nowrap ${
              filtre === o.id ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {o.texte}
          </button>
        ))}
      </div>

      {liste.length === 0 ? (
        <p className="rounded-2xl bg-gray-50 p-6 text-sm text-gray-600">
          Aucune formation ici pour le moment.
        </p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-x-4 gap-y-6">
          {liste.map((e) => (
            <Link
              key={e.slug}
              href={`/lecteur/${e.slug}`}
              className="flex cursor-pointer flex-col gap-2.5 text-gray-900"
            >
              <div
                className="relative flex aspect-video items-end overflow-hidden rounded-[14px] p-3.5"
                style={{ background: e.couleur }}
              >
                <span className="max-w-[80%] font-display text-[19px] leading-tight font-bold text-white">
                  {e.court}
                </span>
                <span className="absolute inset-x-0 bottom-0 h-[5px] bg-white/35">
                  <span
                    className="block h-[5px] bg-accent"
                    style={{ width: `${e.progression}%` }}
                  />
                </span>
              </div>
              <p className="text-[15px] leading-snug font-semibold">{e.titre}</p>
              <p className="text-[13px] text-gray-600">
                {e.formateur} ·{" "}
                <span className={e.etat === "pret" ? "font-semibold text-brand" : ""}>
                  {libelle(e)}
                </span>
              </p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}