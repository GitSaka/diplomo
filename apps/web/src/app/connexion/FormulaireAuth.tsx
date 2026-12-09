"use client";

import { useActionState, useState } from "react";
import { seConnecter, creerCompte, type Etat } from "./actions";

const champ = "flex flex-col gap-1.5 text-sm font-semibold text-gray-700";
const entree =
  "h-12 rounded-xl border border-gray-300 px-3.5 text-[15px] font-normal outline-none focus:border-brand";
const bouton =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full border border-brand bg-brand px-[18px] text-[15px] font-semibold text-white hover:bg-brand-dark disabled:opacity-60";

function Erreur({ texte }: { texte?: string }) {
  if (!texte) return null;
  return (
    <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
      {texte}
    </p>
  );
}

export default function FormulaireAuth() {
  const [mode, setMode] = useState<"connexion" | "inscription">("connexion");
  const [etatCo, actionCo, enCoursCo] = useActionState<Etat, FormData>(seConnecter, {});
  const [etatIns, actionIns, enCoursIns] = useActionState<Etat, FormData>(creerCompte, {});

  const onglet = (actif: boolean) =>
    `flex-1 min-h-11 rounded-full text-[15px] font-semibold ${
      actif ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"
    }`;

  return (
    <div className="flex w-full max-w-[420px] flex-col gap-[18px]">
      <div role="tablist" className="flex rounded-full bg-gray-100 p-1">
        <button type="button" role="tab" aria-selected={mode === "connexion"} onClick={() => setMode("connexion")} className={onglet(mode === "connexion")}>
          Connexion
        </button>
        <button type="button" role="tab" aria-selected={mode === "inscription"} onClick={() => setMode("inscription")} className={onglet(mode === "inscription")}>
          Créer un compte
        </button>
      </div>

      {mode === "connexion" ? (
        <form action={actionCo} className="flex flex-col gap-[18px]">
          <h1 className="text-[28px] font-bold">Content de te revoir</h1>
          <Erreur texte={etatCo.erreur} />
          <label className={champ}>
            E-mail
            <input name="email" type="email" required defaultValue={etatCo.email} placeholder="nom@mail.com" className={entree} />
          </label>
          <label className={champ}>
            Mot de passe
            <input name="password" type="password" required placeholder="••••••••" className={entree} />
          </label>
          <button type="submit" disabled={enCoursCo} className={bouton}>
            {enCoursCo ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      ) : (
        <form action={actionIns} className="flex flex-col gap-[18px]">
          <h1 className="text-[28px] font-bold">Crée ton compte</h1>
          <Erreur texte={etatIns.erreur} />
          <label className={champ}>
            Nom complet
            <input name="nom" type="text" required placeholder="Prénom Nom" className={entree} />
          </label>
          <label className={champ}>
            E-mail
            <input name="email" type="email" required defaultValue={etatIns.email} placeholder="nom@mail.com" className={entree} />
          </label>
          <label className={champ}>
            Mot de passe
            <input name="password" type="password" required minLength={6} placeholder="6 caractères minimum" className={entree} />
          </label>
          <button type="submit" disabled={enCoursIns} className={bouton}>
            {enCoursIns ? "Création…" : "Créer mon compte"}
          </button>
        </form>
      )}

      <div className="rounded-[14px] bg-gray-50 px-4 py-3.5 text-[13px] leading-normal text-gray-600">
        Tu t’inscris comme <strong className="text-gray-900">apprenant</strong>. Pour
        devenir <strong className="text-gray-900">formateur</strong>, tu feras une
        demande après la création du compte, validée par l’équipe avant toute
        publication.
      </div>
    </div>
  );
}