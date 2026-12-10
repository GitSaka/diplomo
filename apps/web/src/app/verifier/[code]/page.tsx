import Link from "next/link";
import type { Metadata } from "next";
import { attestations } from "@/data/exemples";

export const instant = false;

export const metadata: Metadata = {
  title: "Vérification d’attestation · Diplomo",
  robots: { index: false },
};

export function generateStaticParams() {
  return attestations.map((a) => ({ code: a.code }));
}

export default async function PageVerification({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const a = attestations.find((x) => x.code === code.toUpperCase());

  const lignes = a
    ? [
        ["Titulaire", a.nom],
        ["Formation", a.titre],
        ["Formateur", a.formateur],
        ["Résultat", `Admis · ${a.mention} (${a.note})`],
        ["Date de l’examen", a.dateLongue],
        ["Numéro", a.code],
      ]
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center border-b border-gray-200 bg-white px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-gray-900">
          <span className="flex size-9 items-center justify-center rounded-[10px] bg-brand">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
              <path d="M7 4v16l13-8z" />
            </svg>
          </span>
          <span className="font-display text-[21px] font-bold">Diplomo</span>
        </Link>
      </header>

      <main className="mx-auto flex max-w-[640px] flex-col gap-5 px-4 py-8 sm:gap-6 sm:py-14">
        <p className="text-sm break-all text-gray-600">
          diplomo.africa/verifier/<strong className="text-gray-900">{code}</strong>
        </p>

        {a ? (
          <div className="flex flex-col gap-4 rounded-[20px] border border-gray-200 bg-white p-5 sm:p-7">
            <div className="flex items-center gap-3.5 rounded-[14px] bg-[#ecfdf3] p-4 text-[#05603a]">
              <span className="flex size-11 flex-none items-center justify-center rounded-full bg-[#12b76a]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <div>
                <h1 className="text-xl font-bold sm:text-[22px]">Attestation authentique</h1>
                <p className="text-sm">Délivrée par Diplomo et toujours valide.</p>
              </div>
            </div>

            <div>
              {lignes.map(([k, v], i) => (
                <p
                  key={k}
                  className={`flex flex-col gap-0.5 py-3.5 text-[15px] sm:flex-row sm:justify-between sm:gap-4 ${
                    i > 0 ? "border-t border-gray-200" : ""
                  }`}
                >
                  <span className="text-gray-600">{k}</span>
                  <span className="font-semibold sm:text-right">{v}</span>
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 rounded-[20px] border border-gray-200 bg-white p-5 sm:p-7">
            <div className="flex items-center gap-3.5 rounded-[14px] bg-[#fef3f2] p-4 text-[#b42318]">
              <span className="flex size-11 flex-none items-center justify-center rounded-full bg-[#f04438]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </span>
              <div>
                <h1 className="text-xl font-bold sm:text-[22px]">Attestation introuvable</h1>
                <p className="text-sm">Aucune attestation ne correspond à ce numéro.</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-600">
              Vérifie le numéro (il commence par DIP-) ou scanne à nouveau le QR
              code du document. Si le problème persiste, contacte la personne qui
              t’a remis l’attestation.
            </p>
          </div>
        )}

        <p className="text-[13px] leading-relaxed text-gray-500">
          Cette page s’ouvre en scannant le QR code de l’attestation. Si une
          attestation est annulée par l’administration, la page affiche
          « Attestation révoquée » en rouge.
        </p>
      </main>
    </div>
  );
}