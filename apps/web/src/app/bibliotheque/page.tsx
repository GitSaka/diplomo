import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import Coquille from "@/components/Coquille";
import BibliothequeContenu from "@/components/BibliothequeContenu";
import { createClient } from "@/lib/supabase/server";


async function Salutation() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profil } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user!.id)
    .single();

  const prenom = profil?.full_name?.split(" ")[0] ?? "";

  return (
    <div className="flex flex-col gap-1.5">
      <h1 className="text-[30px] font-bold">Bonjour {prenom}</h1>
      <p className="text-[15px] text-gray-600">Reprends où tu en étais.</p>
    </div>
  );
}

export default function PageBibliotheque() {
  return (
    <Coquille>
      <Suspense fallback={<div className="h-[72px]" />}>
        <Salutation />
      </Suspense>

      <Link
        href="/lecteur/site-web-de-a-a-z"
        className="flex cursor-pointer flex-wrap items-center gap-5 rounded-[20px] bg-brand-dark p-5 text-white"
      >
        <span className="flex aspect-video flex-[0_1_300px] items-center justify-center rounded-[14px] bg-brand">
          <span className="flex size-14 items-center justify-center rounded-full bg-accent">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#3b2200" aria-hidden="true">
              <path d="M7 4v16l13-8z" />
            </svg>
          </span>
        </span>
        <span className="flex flex-[1_1_300px] flex-col gap-2">
          <span className="text-[13px] font-semibold text-[#9cc5ba]">Continuer · Leçon 4 sur 10</span>
          <span className="font-display text-2xl font-bold">Créer son site web de A à Z</span>
          <span className="text-sm text-[#cfe7e0]">Première page · reprise à 4:51</span>
          <span className="mt-1.5 h-2 rounded bg-[#134b40]">
            <span className="block h-2 w-[30%] rounded bg-accent" />
          </span>
          <span className="text-[13px] text-[#cfe7e0]">30 % terminé</span>
        </span>
      </Link>

      <BibliothequeContenu />

      
    </Coquille>
  );
}