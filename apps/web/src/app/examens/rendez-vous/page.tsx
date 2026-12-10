import Link from "next/link";
import Coquille from "@/components/Coquille";
import { rendezVous as r } from "@/data/exemples";

export default function PageRendezVous() {
  return (
    <Coquille>
      <div className="flex flex-col gap-1.5">
        <Link href="/examens" className="text-sm font-semibold text-brand hover:text-brand-dark">
          ← Mes examens
        </Link>
        <h1 className="text-[30px] font-bold">Mon rendez-vous d’examen</h1>
      </div>

      <section className="flex flex-wrap items-center gap-4 rounded-[18px] border-2 border-brand bg-[#f2faf7] p-5">
        <span
          className="flex size-14 flex-none items-center justify-center rounded-full font-display text-lg font-bold text-white"
          style={{ background: r.couleur }}
        >
          {r.initiales}
        </span>
        <div className="flex flex-[1_1_260px] flex-col gap-1">
          <p className="text-[13px] font-bold text-brand">Examen · {r.delai}</p>
          <h2 className="text-xl font-semibold">{r.formation}</h2>
          <p className="text-sm text-gray-600">
            Avec {r.formateur} · {r.quand}, {r.horaire} · {r.duree}
          </p>
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-full border border-gray-300 bg-white px-[18px] text-sm font-semibold hover:bg-gray-50"
        >
          Reprogrammer
        </button>
      </section>

      <section className="flex flex-col gap-3 rounded-[18px] border border-gray-200 p-6">
        <h2 className="text-xl font-semibold">Comment retrouver ton formateur</h2>
        <p className="text-sm leading-relaxed text-gray-600">
          L’examen se passe en appel, en dehors de Diplomo. Voici le moyen de
          contact indiqué par {r.formateur} :
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-50 px-4 py-3.5">
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="text-[13px] font-semibold text-gray-600">{r.contactType}</span>
            <span className="truncate text-sm font-medium">{r.contactValeur}</span>
          </div>
          <a
            href={r.contactValeur}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Ouvrir le lien
          </a>
        </div>
        <p className="text-[13px] leading-normal text-gray-500">
          Le lien devient utile à l’heure du rendez-vous. Tu recevras un rappel
          24 h et 1 h avant.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="flex flex-col gap-3.5 rounded-[18px] border border-gray-200 p-6">
          <h2 className="text-lg font-semibold">Déroulé de l’examen</h2>
          {r.deroule.map((t, i) => (
            <p key={t} className="flex items-center gap-2.5 text-sm text-gray-700">
              <span className="flex size-6 flex-none items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                {i + 1}
              </span>
              {t}
            </p>
          ))}
        </section>

        <section className="flex flex-col gap-3.5 rounded-[18px] border border-gray-200 p-6">
          <h2 className="text-lg font-semibold">Conseils</h2>
          {r.conseils.map((t) => (
            <p key={t} className="flex gap-2.5 text-sm leading-normal text-gray-700">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0b6b57" strokeWidth="2.4" aria-hidden="true" className="mt-0.5 flex-none">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {t}
            </p>
          ))}
        </section>
      </div>

      <div className="rounded-2xl bg-[#fff6e5] px-[18px] py-4 text-sm leading-normal text-[#5c3a00]">
        <strong>Après l’examen</strong> : {r.formateur} saisit ton résultat sur
        Diplomo. Si tu es admis(e), ton attestation apparaît dans « Mes
        attestations », prête à télécharger.
      </div>
    </Coquille>
  );
}