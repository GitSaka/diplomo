import Link from "next/link";
import Coquille from "@/components/Coquille";
import CarteFormation from "@/components/CarteFormation";
import { formations, formateurs } from "@/data/exemples";

const etapes = [
  "Regarde les leçons vidéo",
  "Passe l’examen en appel vidéo",
  "Télécharge ton attestation",
];

const puces = ["Tout", "Gratuit", "Informatique", "Marketing digital", "Excel", "Anglais", "Entrepreneuriat", "Design graphique"];

export default function Accueil() {
  return (
    <Coquille>
      <section className="flex flex-wrap items-center gap-6 rounded-[20px] bg-brand-dark p-8 text-white">
        <div className="flex flex-[1_1_360px] flex-col gap-3">
          <h1 className="text-4xl leading-[1.15] font-bold">
            Apprends en vidéo, passe ton examen, reçois ton attestation
          </h1>
          <p className="text-base leading-relaxed text-[#cfe7e0]">
            Des formations courtes et pratiques avec de vrais formateurs. Commence gratuitement.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1.5">
            <Link
              href="/explorer"
              className="inline-flex min-h-11 items-center rounded-full border border-accent bg-accent px-[18px] text-sm font-semibold text-[#3b2200]"
            >
              Voir les formations gratuites
            </Link>
            <Link
              href="/explorer"
              className="inline-flex min-h-11 items-center rounded-full border border-[#5c8c80] px-[18px] text-sm font-semibold text-white"
            >
              Comment ça marche
            </Link>
          </div>
        </div>

        <div className="flex flex-[0_1_380px] flex-col gap-2.5">
          {etapes.map((t, i) => (
            <div key={t} className="flex items-center gap-3 rounded-[14px] bg-[#134b40] px-3.5 py-3">
              <span className="flex size-[30px] items-center justify-center rounded-full bg-accent text-sm font-bold text-[#3b2200]">
                {i + 1}
              </span>
              <span className="text-[15px] font-medium">{t}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="flex gap-2.5 overflow-x-auto pb-1">
        {puces.map((p, i) => (
          <button
            key={p}
            type="button"
            className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap ${
              i === 0 ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[22px] font-semibold">Formations populaires</h2>
          <Link href="/explorer" className="text-sm font-semibold text-brand hover:text-brand-dark">
            Tout voir
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-x-4 gap-y-6">
          {formations.map((f) => (
            <CarteFormation key={f.slug} f={f} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-[22px] font-semibold">Formateurs à suivre</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
          {formateurs.map((f) => (
            <Link
              key={f.nom}
              href="/chaine"
              className="flex items-center gap-3 rounded-2xl border border-gray-200 p-4 text-gray-900"
            >
              <span
                className="flex size-12 items-center justify-center rounded-full font-bold text-white"
                style={{ background: f.couleur }}
              >
                {f.initiales}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold">{f.nom}</span>
                <span className="text-[13px] text-gray-600">{f.sousTitre}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </Coquille>
  );
}