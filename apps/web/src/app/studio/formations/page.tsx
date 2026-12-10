import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import StudioCoquille from "@/components/StudioCoquille";
import { createClient } from "@/lib/supabase/server";

const statuts: Record<string, { texte: string; classe: string }> = {
  brouillon: { texte: "Brouillon", classe: "bg-gray-100 text-gray-700" },
  en_validation: { texte: "En validation", classe: "bg-[#fef0c7] text-[#93370d]" },
  publiee: { texte: "Publiée", classe: "bg-[#ecfdf3] text-[#05603a]" },
  refusee: { texte: "Refusée", classe: "bg-[#fef3f2] text-[#b42318]" },
  archivee: { texte: "Archivée", classe: "bg-gray-100 text-gray-500" },
};

function prix(n: number) {
  return n === 0 ? "Gratuit" : `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

async function Liste() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("courses")
    .select("id, title, status, price_amount")
    .eq("trainer_id", user!.id)
    .order("created_at", { ascending: false });

  const formations = data ?? [];

  if (formations.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-2xl border border-gray-200 bg-white p-6">
        <p className="text-[15px] text-gray-700">
          Tu n’as pas encore de formation. Crée la première !
        </p>
        <Link
          href="/studio/formations/nouvelle"
          className="inline-flex min-h-11 items-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Créer une formation
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white px-5 py-2">
      {formations.map((f, i) => {
        const s = statuts[f.status] ?? statuts.brouillon;
        return (
          <div
            key={f.id}
            className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 py-3.5 text-sm ${i > 0 ? "border-t border-gray-200" : ""}`}
          >
            <span className="w-full font-semibold md:w-auto md:flex-1">{f.title}</span>
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${s.classe}`}>{s.texte}</span>
            <span className="text-gray-700">{prix(f.price_amount)}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function PageMesFormations() {
  return (
    <StudioCoquille>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold md:text-[28px]">Mes formations</h1>
        <Link
          href="/studio/formations/nouvelle"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Nouvelle formation
        </Link>
      </div>
      <Suspense fallback={<div className="h-32 animate-pulse rounded-2xl bg-gray-100" />}>
        <Liste />
      </Suspense>
    </StudioCoquille>
  );
}