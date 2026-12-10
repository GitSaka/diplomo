import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export default async function StudioProfil() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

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
    <p className="flex items-center gap-2.5 px-3.5 pt-2.5 pb-4 text-sm text-white">
      <span className="flex size-9 items-center justify-center rounded-full bg-accent text-[13px] font-bold text-[#3b2200]">
        {initiales}
      </span>
      {nom}
    </p>
  );
}