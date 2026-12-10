import Link from "next/link";
import { notFound } from "next/navigation";
import Entete from "@/components/Entete";
import OngletsLecon from "@/components/OngletsLecon";
import { formations } from "@/data/exemples";
import { programmeLecteur, questionsExemple } from "@/data/detail";
export const instant = false;

export function generateStaticParams() {
  return formations.map((f) => ({ slug: f.slug }));
}



export default async function PageLecteur({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = formations.find((x) => x.slug === slug);


    let numero = 0;
  const modulesNumerotes = programmeLecteur.map((m) => ({
    ...m,
    lecons: m.lecons.map((l) => ({ ...l, numero: ++numero })),
  }));

  const libelle = {
    faite: "Terminée",
    "en-cours": "En cours de lecture",
    "a-faire": "À regarder",
  } as const;

  if (!f) notFound();

  return (
    <div className="min-h-screen bg-white">
      <Entete />

      <div className="mx-auto flex max-w-[1600px] flex-wrap gap-6 px-4 pt-5 pb-12 md:px-6">
        <main className="flex min-w-0 flex-[999_1_640px] flex-col gap-4">
          <div className="relative flex aspect-video items-center justify-center rounded-2xl bg-gray-900">
            <span className="flex size-[72px] items-center justify-center rounded-full bg-white/15">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                <path d="M7 4v16l13-8z" />
              </svg>
            </span>
            <div className="absolute right-4 bottom-3.5 left-4 flex flex-col gap-2">
              <span className="h-[5px] rounded-sm bg-white/30">
                <span className="block h-[5px] w-2/5 rounded-sm bg-accent" />
              </span>
              <span className="flex justify-between text-[13px] text-white">
                <span>4:51 / 12:00</span>
                <span>Vitesse 1× · Qualité auto · Sous-titres</span>
              </span>
            </div>
          </div>

          <p className="text-[13px] font-semibold text-brand">{f.titre} · Module 1</p>
          <h1 className="text-[26px] font-bold">Leçon 4 · Créer sa première page web</h1>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/chaine" className="mr-auto flex items-center gap-2.5 text-gray-900">
              <span className="flex size-[42px] items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {f.initiales}
              </span>
              <span className="flex flex-col">
                <span className="font-semibold">{f.formateur}</span>
                <span className="text-[13px] text-gray-600">Formateur · {f.apprenants}</span>
              </span>
            </Link>
            <button type="button" className="inline-flex min-h-11 items-center rounded-full border border-gray-300 px-[18px] text-sm font-semibold hover:bg-gray-50">
              Suivre
            </button>
            <button type="button" className="inline-flex min-h-11 items-center rounded-full border border-gray-300 px-[18px] text-sm font-semibold hover:bg-gray-50">
              Leçon précédente
            </button>
            <button type="button" className="inline-flex min-h-11 items-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark">
              Marquer comme terminée
            </button>
          </div>

          <OngletsLecon questions={questionsExemple} />
        </main>

                <aside className="flex max-w-[420px] flex-[1_1_340px] flex-col gap-3.5 self-start rounded-2xl border border-gray-200 p-[18px] lg:sticky lg:top-[85px]">
                    <div>
                        <h2 className="text-lg font-semibold">Programme</h2>
                        <p className="mt-1 text-[13px] text-gray-600">3 leçons sur 10 terminées</p>
                    </div>
                    <span className="h-1.5 shrink-0 rounded-sm bg-gray-100">
                        <span className="block h-1.5 w-[30%] rounded-sm bg-brand" />
                    </span>


                        <div className="flex max-h-[370px] flex-col gap-3.5 overflow-y-auto pr-1">

                        
                                {modulesNumerotes.map((m) => (
                                    <div key={m.titre} className="flex shrink-0 flex-col gap-1">
                                    <p className="py-1.5 text-[13px] font-bold text-gray-600">{m.titre}</p>
                                    {m.lecons.map((l) => (
                                        <a
                                        key={l.titre}
                                        href="#"
                                        className={`flex gap-3 rounded-xl p-2 ${
                                            l.etat === "en-cours" ? "bg-brand-soft" : "hover:bg-gray-50"
                                        }`}
                                        >
                                        <span
                                            className="relative flex aspect-video w-32 flex-none items-center justify-center overflow-hidden rounded-lg"
                                            style={{ background: f.couleur }}
                                        >
                                            <span className="font-display text-lg font-bold text-white/90">
                                            {l.numero}
                                            </span>
                                            <span className="absolute right-1 bottom-1 rounded bg-black/75 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                                            {l.duree}
                                            </span>
                                            {l.etat === "faite" && (
                                            <span className="absolute top-1 left-1 flex size-5 items-center justify-center rounded-full bg-white">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0b6b57" strokeWidth="3" aria-hidden="true">
                                                <path d="M20 6 9 17l-5-5" />
                                                </svg>
                                            </span>
                                            )}
                                            {l.etat === "en-cours" && (
                                            <span className="absolute bottom-0 left-0 h-1 w-2/5 bg-accent" />
                                            )}
                                        </span>
                                        <span className="flex min-w-0 flex-col justify-center gap-0.5">
                                            <span
                                            className={`text-sm leading-snug font-semibold ${
                                                l.etat === "en-cours" ? "text-brand" : "text-gray-900"
                                            }`}
                                            >
                                            {l.titre}
                                            </span>
                                            <span className="text-xs text-gray-500">{libelle[l.etat]}</span>
                                        </span>
                                        </a>
                                    ))}
                                    </div>
                                ))}

                    </div>

                    <div className="flex shrink-0 flex-col gap-2 border-t border-gray-200 pt-3">
                        <div className="grid grid-cols-2 gap-2">
                            {["Examen", "Attestation"].map((t) => (
                                <p key={t} className="flex min-h-10 items-center gap-2 rounded-[10px] bg-gray-50 px-2.5 text-sm text-gray-500">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                        <rect x="5" y="11" width="14" height="10" rx="2" />
                                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                    </svg>
                                    {t}
                                </p>
                            ))}
                        </div>
                        <p className="text-xs leading-normal text-gray-500">
                            Se débloquent quand toutes les leçons sont terminées.
                        </p>
                    </div>
              </aside>
      </div>
    </div>
  );
}