"use client";

import { useActionState, useState } from "react";
import { creerFormation, type Etat } from "./actions";

type Categorie = { id: number; name: string };

const champ = "flex flex-col gap-1.5 text-sm font-semibold text-gray-700";
const entree =
  "min-h-12 rounded-xl border border-gray-300 bg-white px-3.5 text-base font-normal outline-none focus:border-brand";
const choix =
  "flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border border-gray-300 px-3.5 text-sm has-[:checked]:border-brand has-[:checked]:bg-[#f2faf7]";

function espaces(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export default function FormulaireFormation({ categories }: { categories: Categorie[] }) {
  const [etat, action, enCours] = useActionState<Etat, FormData>(creerFormation, {});
  const [payante, setPayante] = useState(false);
  const [prix, setPrix] = useState("");

  const montant = Number(prix);
  const part = Number.isFinite(montant) && montant > 0 ? Math.floor(montant * 0.7) : 0;

  return (
    <form action={action} className="flex max-w-[640px] flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5">
      {etat.erreur && (
        <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {etat.erreur}
        </p>
      )}

      <label className={champ}>
        Titre
        <input name="titre" required minLength={3} placeholder="Ex. Créer son site web de A à Z" className={entree} />
      </label>

      <label className={champ}>
        Catégorie
        <select name="categorie" className={entree} defaultValue="">
          <option value="">Choisir…</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label className={champ}>
        Niveau
        <select name="niveau" className={entree} defaultValue="debutant">
          <option value="debutant">Débutant</option>
          <option value="intermediaire">Intermédiaire</option>
          <option value="avance">Avancé</option>
          <option value="tous_niveaux">Tous niveaux</option>
        </select>
      </label>

      <label className={champ}>
        Description
        <textarea
          name="description"
          rows={4}
          placeholder="Ce que les apprenants vont apprendre…"
          className={`${entree} py-3`}
        />
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-semibold text-gray-700">Type d’accès</legend>
        <label className={choix}>
          <input type="radio" name="acces" value="gratuite" defaultChecked onChange={() => setPayante(false)} className="accent-brand" />
          Gratuite
        </label>
        <label className={choix}>
          <input type="radio" name="acces" value="payante" onChange={() => setPayante(true)} className="accent-brand" />
          Payante
        </label>
      </fieldset>

      {payante && (
        <>
          <label className={champ}>
            Prix (FCFA)
            <input
              name="prix"
              type="number"
              inputMode="numeric"
              min={500}
              step={100}
              required
              value={prix}
              onChange={(e) => setPrix(e.target.value)}
              placeholder="Ex. 10000"
              className={entree}
            />
          </label>
          <p className="rounded-xl bg-gray-50 p-3 text-[13px] leading-normal text-gray-600">
            Tu reçois <strong className="text-gray-900">{espaces(part)} FCFA</strong> par vente
            (70 %). La plateforme garde 30 % pour l’hébergement, les paiements et la promotion.
          </p>
        </>
      )}

      <button
        type="submit"
        disabled={enCours}
        className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand bg-brand px-[18px] text-[15px] font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {enCours ? "Création…" : "Créer la formation"}
      </button>
      <p className="text-center text-[13px] text-gray-500">
        La formation est créée en brouillon : tu pourras ajouter ton programme avant de la publier.
      </p>
    </form>
  );
}