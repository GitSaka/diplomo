import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import Coquille from "@/components/Coquille";
import CopierLien from "@/components/CopierLien";
import { attestations } from "@/data/exemples";
export const instant = false;

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function generateStaticParams() {
  return attestations.map((a) => ({ code: a.code }));
}

export default async function PageAttestation({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const a = attestations.find((x) => x.code === code);
  if (!a) notFound();

  const qr = await QRCode.toString(`${SITE}/verifier/${a.code}`, {
    type: "svg",
    margin: 0,
  });

  const lignes = [
    ["Titulaire", a.nom],
    ["Formation", a.titre],
    ["Formateur", a.formateur],
    ["Résultat", `Admis · ${a.mention} (${a.note})`],
    ["Date de l’examen", a.dateLongue],
    ["Numéro", a.code],
  ];

  return (
    <Coquille>
      <div className="flex flex-col gap-1.5">
        <Link href="/attestations" className="text-sm font-semibold text-brand hover:text-brand-dark">
          ← Mes attestations
        </Link>
        <h1 className="text-2xl font-bold sm:text-[30px]">{a.titre}</h1>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
                <a
          href={`/attestations/${a.code}/pdf`}
          download
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand bg-brand px-[18px] text-[15px] font-semibold text-white hover:bg-brand-dark"
        >
          Télécharger le PDF
        </a>
        <CopierLien code={a.code} />
      </div>

      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3 sm:p-5">
        <div className="@container">
          <div className="aspect-[1.414] w-full bg-white p-[2.5cqw]">
            <div className="flex size-full flex-col items-center gap-[1.25cqw] border-2 border-brand px-[6.4cqw] py-[5cqw] text-center">
              <div className="flex items-center gap-[0.9cqw]">
                <span className="flex size-[3.5cqw] items-center justify-center rounded-[0.9cqw] bg-brand">
                  <svg className="size-[45%]" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                    <path d="M7 4v16l13-8z" />
                  </svg>
                </span>
                <span className="font-display text-[2.1cqw] font-bold">Diplomo</span>
              </div>

              <h2 className="mt-[1.6cqw] font-serif text-[4.6cqw] leading-tight font-bold tracking-wide text-brand-dark">
                Attestation de réussite
              </h2>
              <p className="text-[1.6cqw] text-gray-600">Cette attestation est décernée à</p>
              <p className="font-serif text-[3.9cqw] leading-tight font-bold">{a.nom}</p>
              <p className="max-w-[68cqw] text-[1.6cqw] leading-relaxed text-gray-700">
                pour avoir suivi avec succès la formation{" "}
                <strong>« {a.titre} »</strong> ({a.lecons}) et réussi l’examen
                oral avec la mention{" "}
                <strong>
                  {a.mention.replace("Mention ", "")} ({a.note})
                </strong>
                .
              </p>

              <div className="mt-auto flex w-full items-end justify-between gap-[2cqw] text-left">
                <div className="flex min-w-[20cqw] flex-col gap-[0.5cqw]">
                  <p className="font-serif text-[2.4cqw] text-brand-dark italic">{a.formateur}</p>
                  <p className="border-t border-gray-400 pt-[0.5cqw] text-[1.25cqw] font-semibold">
                    {a.formateur}, formateur
                  </p>
                  <p className="text-[1.15cqw] text-gray-600">Examen passé le {a.dateLongue}</p>
                </div>

                <div className="flex size-[8.5cqw] flex-none items-center justify-center rounded-full bg-accent text-center font-display text-[1.07cqw] leading-tight font-bold text-[#3b2200]">
                  CERTIFIÉ
                  <br />
                  DIPLOMO
                </div>

                <div className="flex items-end gap-[1.1cqw]">
                  <div className="text-right text-[1.05cqw] leading-relaxed text-gray-600">
                    <p>N° {a.code}</p>
                    <p>Vérifier : diplomo.africa/verifier</p>
                  </div>
                  <div
                    role="img"
                    aria-label="QR code de vérification"
                    className="size-[8.5cqw] flex-none border border-gray-200 bg-white p-[0.4cqw] [&>svg]:size-full"
                    dangerouslySetInnerHTML={{ __html: qr }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 px-5">
        {lignes.map(([k, v], i) => (
          <p
            key={k}
            className={`flex justify-between gap-4 py-3.5 text-[15px] ${i > 0 ? "border-t border-gray-200" : ""}`}
          >
            <span className="text-gray-600">{k}</span>
            <span className="text-right font-semibold">{v}</span>
          </p>
        ))}
      </div>
    </Coquille>
  );
}