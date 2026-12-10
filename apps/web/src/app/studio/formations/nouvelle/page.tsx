import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import StudioCoquille from "@/components/StudioCoquille";
import { createClient } from "@/lib/supabase/server";
import FormulaireFormation from "./FormulaireFormation";

async function Formulaire() {
  await connection();
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("id, name")
    .order("position");
  return <FormulaireFormation categories={data ?? []} />;
}

export default function PageNouvelleFormation() {
  return (
    <StudioCoquille>
      <div className="flex flex-col gap-1.5">
        <Link href="/studio/formations" className="text-sm font-semibold text-brand hover:text-brand-dark">
          ← Mes formations
        </Link>
        <h1 className="text-2xl font-bold md:text-[28px]">Nouvelle formation</h1>
      </div>
      <Suspense fallback={<div className="h-64 max-w-[640px] animate-pulse rounded-2xl bg-gray-100" />}>
        <Formulaire />
      </Suspense>
    </StudioCoquille>
  );
}