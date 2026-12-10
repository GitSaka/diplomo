import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { seDeconnecter } from "@/app/connexion/actions";
import MenuCompte from "./MenuCompte";

const lien =
  "flex min-h-10 w-full items-center rounded-xl px-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900";

export default async function ZoneUtilisateur() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <Link
        href="/connexion"
        className="inline-flex min-h-11 items-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Se connecter
      </Link>
    );
  }

  const { data: profil } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const nom = profil?.full_name || user.email || "";
  const initiales = nom
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((m: string) => m[0])
    .join("")
    .toUpperCase();

    return (
    <MenuCompte initiales={initiales}>
      <p className="truncate px-3 py-2 text-sm font-semibold">{nom}</p>
      <Link href="/bibliotheque" className={lien}>
        Ma bibliothèque
      </Link>
      <Link href="/attestations" className={lien}>
        Mes attestations
      </Link>
      <form action={seDeconnecter}>
        <button type="submit" className={lien}>
          Se déconnecter
        </button>
      </form>
    </MenuCompte>
  );
}