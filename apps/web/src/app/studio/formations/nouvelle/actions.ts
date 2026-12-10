"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Etat = { erreur?: string };

function slugifier(texte: string) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export async function creerFormation(_: Etat, formData: FormData): Promise<Etat> {
  const titre = String(formData.get("titre") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const niveau = String(formData.get("niveau") ?? "");
  const categorie = Number(formData.get("categorie"));
  const payante = formData.get("acces") === "payante";
  const prix = payante ? Number(formData.get("prix")) : 0;

  if (titre.length < 3) return { erreur: "Le titre doit faire au moins 3 caractères." };
  if (!["debutant", "intermediaire", "avance", "tous_niveaux"].includes(niveau))
    return { erreur: "Niveau invalide." };
  if (payante && (!Number.isInteger(prix) || prix < 500))
    return { erreur: "Le prix minimum est de 500 FCFA." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/connexion");

  const slug = `${slugifier(titre) || "formation"}-${Math.random().toString(36).slice(2, 6)}`;

  const { error } = await supabase.from("courses").insert({
    trainer_id: user.id,
    category_id: categorie || null,
    title: titre,
    slug,
    description: description || null,
    level: niveau,
    price_amount: prix,
    currency: "XOF",
    status: "brouillon",
  });

  if (error) {
    console.error("ERREUR CREATION FORMATION :", error.message);
    return {
      erreur:
        error.code === "42501"
          ? "Ton compte n’est pas encore validé comme formateur."
          : "Impossible de créer la formation. Réessaie.",
    };
  }

  redirect("/studio/formations");
}