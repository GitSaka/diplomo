import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { seDeconnecter } from "../connexion/actions";
import { connection } from "next/server";

async function Bienvenue() {

  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profil } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user!.id)
    .single();

  return (
    <>
      <h1 className="text-2xl font-semibold">Bonjour {profil?.full_name}</h1>
      <p className="text-gray-600">Rôle : {profil?.role}</p>
    </>
  );
}

export default function PageBibliotheque() {
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-6">
      <Suspense fallback={<p>Chargement…</p>}>
        <Bienvenue />
      </Suspense>
      <form action={seDeconnecter}>
        <button
          type="submit"
          className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100"
        >
          Se déconnecter
        </button>
      </form>
    </main>
  );
}