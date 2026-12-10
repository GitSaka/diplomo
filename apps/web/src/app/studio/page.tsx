import Link from "next/link";
import StudioCoquille from "@/components/StudioCoquille";
import {
  studioStats,
  studioExamens,
  studioQuestions,
  studioFormations,
} from "@/data/exemples";

const pastille: Record<string, string> = {
  "Publiée": "bg-[#ecfdf3] text-[#05603a]",
  "En validation": "bg-[#fef0c7] text-[#93370d]",
  "Brouillon": "bg-gray-100 text-gray-700",
};

const carte = "rounded-2xl border border-gray-200 bg-white p-5";

export default function PageStudio() {
  return (
    <StudioCoquille>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold md:text-[28px]">Tableau de bord</h1>
        <Link
          href="/studio/formations/nouvelle"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Créer une formation
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {studioStats.map((s) => (
          <div key={s.label} className={`${carte} flex flex-col gap-1.5 p-4 md:p-5`}>
            <p className="text-[13px] font-medium text-gray-600">{s.label}</p>
            <p className="font-display text-xl font-bold md:text-[26px]">{s.valeur}</p>
            <p className="text-[13px] text-[#05603a]">{s.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={`${carte} flex flex-col gap-1`}>
          <h2 className="pb-2 text-lg font-semibold">Examens à venir</h2>
          {studioExamens.map((e) => (
            <div
              key={e.quand + e.nom}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-gray-200 py-3"
            >
              <span className="w-full text-sm font-bold sm:w-auto sm:min-w-[92px]">{e.quand}</span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-semibold">{e.nom}</span>
                <span className="text-[13px] text-gray-600">{e.cours}</span>
              </span>
              <Link
                href="/studio/examens"
                className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold ${
                  e.actif
                    ? "border-brand bg-brand text-white hover:bg-brand-dark"
                    : "border-gray-300 bg-white hover:bg-gray-50"
                }`}
              >
                {e.actif ? "Saisir le résultat" : "Voir"}
              </Link>
            </div>
          ))}
        </section>

        <section className={`${carte} flex flex-col gap-1`}>
          <h2 className="pb-2 text-lg font-semibold">
            Questions sans réponse{" "}
            <span className="ml-1 rounded-full bg-[#fef0c7] px-2.5 py-0.5 align-middle text-[13px] font-semibold text-[#93370d]">
              {studioQuestions.length}
            </span>
          </h2>
          {studioQuestions.map((q) => (
            <Link
              key={q.texte}
              href="/studio/questions"
              className="flex flex-col gap-1 border-t border-gray-200 py-3 text-gray-900"
            >
              <span className="text-sm font-semibold">{q.texte}</span>
              <span className="text-[13px] text-gray-600">{q.meta}</span>
            </Link>
          ))}
        </section>
      </div>

      <section className={`${carte} flex flex-col gap-1`}>
        <h2 className="pb-2 text-lg font-semibold">Mes formations</h2>
        {studioFormations.map((f) => (
          <div
            key={f.titre}
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-gray-200 py-3 text-sm"
          >
            <span className="w-full font-semibold md:w-auto md:flex-1">{f.titre}</span>
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${pastille[f.statut]}`}>
              {f.statut}
            </span>
            <span className="text-gray-700">{f.prix}</span>
            <span className="text-gray-600">{f.apprenants} apprenants</span>
            <span className="text-gray-600">★ {f.note}</span>
          </div>
        ))}
      </section>
    </StudioCoquille>
  );
}