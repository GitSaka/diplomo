"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function seConnecter(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });

  if (error) redirect("/connexion?erreur=identifiants");
  redirect("/bibliotheque");
}

export async function creerCompte(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
    options: {
      data: { full_name: String(formData.get("nom")) },
    },
  });

    if (error) {
    console.error("ERREUR INSCRIPTION :", error.message);
    redirect("/connexion?erreur=inscription");
  }
  redirect("/bibliotheque");
}

export async function seDeconnecter() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}