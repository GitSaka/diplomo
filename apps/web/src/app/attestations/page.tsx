import Link from "next/link";
import Coquille from "@/components/Coquille";
import CopierLien from "@/components/CopierLien";
import { attestations } from "@/data/exemples";

export default function PageAttestations() {
  return (
    <Coquille>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[30px] font-bold">Mes attestations</h1>
        <p className="text-[15px] text-gray-600">
          Télécharge tes attestations en PDF ou partage leur lien de vérification.
        </p>
      </div>

      <div className="flex items-center gap-3.5 rounded-2xl bg-[#ecfdf3] px-[18px] py-4 text-[#05603a]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" className="flex-none">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <p className="text-[15px]">
          <strong>Nouvelle attestation disponible</strong> · {attestations[0].titre}
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-5">
        {attestations.map((a) => (
          <article key={a.code} className="flex flex-col overflow-hidden rounded-[18px] border border-gray-200">
            <Link
              href={`/attestations/${a.code}`}
              className="flex aspect-[1.414] items-center justify-center bg-gray-50 p-5"
            >
              <span className="flex size-full flex-col items-center justify-center gap-1.5 rounded-md border-[6px] border-double border-brand bg-white">
                <span className="font-display text-base font-bold tracking-[0.08em] text-brand">
                  ATTESTATION
                </span>
                <span className="text-xs text-gray-600">décernée à</span>
                <span className="font-display text-lg font-bold">{a.nom}</span>
                <span className="px-3 text-center text-xs text-gray-600">{a.titre}</span>
              </span>
            </Link>

            <div className="flex flex-col gap-3 px-[18px] py-4">
              <div>
                <h2 className="text-[17px] font-semibold">{a.titre}</h2>
                <p className="mt-1 text-[13px] text-gray-600">
                  {a.formateur} · {a.date} · {a.mention}
                </p>
              </div>
              <p className="text-[13px] text-gray-600">N° {a.code}</p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/attestations/${a.code}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  Télécharger le PDF
                </Link>
                <CopierLien code={a.code} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </Coquille>
  );
}