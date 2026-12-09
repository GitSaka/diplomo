"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Etat = { erreur?: string; email?: string };

function traduire(message: string) {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "E-mail ou mot de passe incorrect.";
  if (m.includes("already registered")) return "Cet e-mail a déjà un compte. Connecte-toi.";
  if (m.includes("rate limit")) return "Trop de tentatives. Réessaie dans un moment.";
  if (m.includes("invalid")) return "Adresse e-mail invalide.";
  if (m.includes("password")) return "Mot de passe trop faible (6 caractères minimum).";
  return "Une erreur est survenue. Réessaie.";
}

export async function seConnecter(_: Etat, formData: FormData): Promise<Etat> {
  const email = String(formData.get("email"));
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: String(formData.get("password")),
  });

  if (error) {
    console.error("ERREUR CONNEXION :", error.message);
    return { erreur: traduire(error.message), email };
  }
  redirect("/bibliotheque");
}

export async function creerCompte(_: Etat, formData: FormData): Promise<Etat> {
  const email = String(formData.get("email"));
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password: String(formData.get("password")),
    options: { data: { full_name: String(formData.get("nom")) } },
  });

  if (error) {
    console.error("ERREUR INSCRIPTION :", error.message);
    return { erreur: traduire(error.message), email };
  }
  redirect("/bibliotheque");
}

export async function seDeconnecter() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}