import Link from "next/link";
import { notFound } from "next/navigation";
import Entete from "@/components/Entete";
import { formations } from "@/data/exemples";
import { apprendre, modules, avis } from "@/data/detail";
export const instant = false;

export function generateStaticParams() {
  return formations.map((f) => ({ slug: f.slug }));
}

export default async function PageFormation({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = formations.find((x) => x.slug === slug);
  if (!f) notFound();

  return (
    <div className="min-h-screen bg-white">
      <Entete />

      <div className="mx-auto flex max-w-[1240px] flex-wrap items-start gap-8 px-4 pt-7 pb-14 md:px-6">
        <main className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
          <div className="relative flex aspect-video items-center justify-center rounded-[18px] bg-brand-dark">
            <span className="flex size-[76px] items-center justify-center rounded-full bg-accent">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#3b2200" aria-hidden="true">
                <path d="M7 4v16l13-8z" />
              </svg>
            </span>
            <span className="absolute bottom-[18px] left-[18px] rounded-lg bg-black/60 px-2.5 py-1.5 text-[13px] font-semibold text-white">
              Vidéo de présentation · 2 min
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold text-brand">{f.niveau}</p>
            <h1 className="text-[34px] leading-[1.15] font-bold">{f.titre}</h1>
            <p className="text-base leading-relaxed text-gray-600">
              Apprends pas à pas, même sans expérience. Un examen oral avec le
              formateur valide ta formation.
            </p>
            <div className="flex flex-wrap gap-x-[18px] gap-y-2 text-sm text-gray-700">
              <span>4,8 sur 5 (312 avis)</span>
              <span>{f.apprenants}</span>
              <span>10 leçons · {f.duree}</span>
              <span>Attestation incluse</span>
            </div>
          </div>

          <Link
            href="/chaine"
            className="flex items-center gap-3.5 rounded-2xl border border-gray-200 p-4 text-gray-900"
          >
            <span className="flex size-[52px] items-center justify-center rounded-full bg-brand font-bold text-white">
              {f.initiales}
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="font-semibold">{f.formateur}</span>
              <span className="text-[13px] text-gray-600">
                Formateur · 4 formations · 3 200 apprenants
              </span>
            </span>
            <span className="inline-flex min-h-11 items-center rounded-full border border-gray-300 px-[18px] text-sm font-semibold">
              Suivre
            </span>
          </Link>

          <section className="flex flex-col gap-3.5">
            <h2 className="text-[22px] font-semibold">Ce que tu vas apprendre</h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-2.5">
              {apprendre.map((l) => (
                <p key={l} className="flex gap-2.5 text-[15px] leading-normal">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0b6b57" strokeWidth="2.4" aria-hidden="true" className="flex-none">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {l}
                </p>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3.5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[22px] font-semibold">Programme</h2>
              <span className="text-sm text-gray-600">3 modules · 10 leçons</span>
            </div>

            {modules.map((m) => (
              <div key={m.titre} className="overflow-hidden rounded-2xl border border-gray-200">
                <div className="flex justify-between gap-3 bg-gray-50 px-[18px] py-3.5 font-semibold">
                  <span>{m.titre}</span>
                  <span className="text-[13px] font-medium whitespace-nowrap text-gray-600">{m.info}</span>
                </div>
                {m.lecons.map((l) => (
                  <div key={l.titre} className="flex justify-between gap-3 border-t border-gray-200 px-[18px] py-3 text-sm">
                    <span>{l.titre}</span>
                    <span className={`font-medium whitespace-nowrap ${l.apercu ? "text-brand" : "text-gray-600"}`}>
                      {l.duree}
                    </span>
                  </div>
                ))}
              </div>
            ))}

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#fff6e5] px-[18px] py-4 text-sm leading-normal text-[#5c3a00]">
              <strong className="whitespace-nowrap">Fin de formation</strong>
              <span>
                Examen en appel vidéo avec le formateur, puis attestation
                téléchargeable avec QR code de vérification.
              </span>
            </div>
          </section>

          <section className="flex flex-col gap-3.5">
            <h2 className="text-[22px] font-semibold">Avis des apprenants</h2>
            {avis.map((a) => (
              <div key={a.nom} className="flex flex-col gap-1.5 rounded-2xl border border-gray-200 px-[18px] py-4">
                <p className="text-sm font-semibold">
                  {a.nom} · <span className="text-[#b54708]">{a.note}</span>
                </p>
                <p className="text-sm leading-relaxed text-gray-700">{a.texte}</p>
              </div>
            ))}
          </section>
        </main>

        <aside className="flex max-w-[380px] flex-[1_1_320px] flex-col gap-4 rounded-[20px] border border-gray-200 p-6">
          <p className="font-display text-3xl font-bold">{f.prix}</p>
          <p className="text-sm leading-normal text-gray-600">
            Accès complet aux vidéos, à l’examen et à l’attestation.
          </p>
          <Link
            href={`/lecteur/${f.slug}`}
            className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-brand bg-brand px-[18px] text-base font-semibold text-white hover:bg-brand-dark"
          >
            {f.gratuit ? "S’inscrire à la formation" : `Acheter · ${f.prix}`}
          </Link>
          <Link
            href={`/lecteur/${f.slug}`}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-gray-300 px-[18px] text-sm font-semibold hover:bg-gray-50"
          >
            Regarder un aperçu
          </Link>
          <div className="flex flex-col gap-2.5 border-t border-gray-200 pt-4 text-sm text-gray-700">
            <p>10 leçons vidéo · {f.duree}</p>
            <p>Ressources à télécharger</p>
            <p>Questions au formateur</p>
            <p>Examen oral en visio</p>
            <p>Attestation avec QR code</p>
            <p>Accès sur web et mobile</p>
          </div>
        </aside>
      </div>
    </div>
  );
}