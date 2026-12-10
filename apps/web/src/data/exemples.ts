export type Formation = {
  slug: string;
  titre: string;
  court: string;
  formateur: string;
  initiales: string;
  apprenants: string;
  niveau: string;
  duree: string;
  prix: string;
  gratuit: boolean;
  couleur: string;
};

export const formations: Formation[] = [
  { slug: "site-web-de-a-a-z", titre: "Créer son site web de A à Z", court: "Site web de A à Z", formateur: "Marc Dossou", initiales: "MD", apprenants: "1 240 apprenants", niveau: "Débutant", duree: "6 h 20", prix: "Gratuit", gratuit: true, couleur: "#0B6B57" },
  { slug: "excel-bureau", titre: "Excel pour le bureau : les essentiels", court: "Excel au bureau", formateur: "Awa Koné", initiales: "AK", apprenants: "860 apprenants", niveau: "Débutant", duree: "4 h 05", prix: "5 000 FCFA", gratuit: false, couleur: "#1E40AF" },
  { slug: "vendre-facebook-whatsapp", titre: "Vendre sur Facebook et WhatsApp", court: "Vendre en ligne", formateur: "Koffi Agbo", initiales: "KA", apprenants: "2 110 apprenants", niveau: "Intermédiaire", duree: "3 h 40", prix: "7 500 FCFA", gratuit: false, couleur: "#9A3412" },
  { slug: "anglais-professionnel", titre: "Anglais professionnel pour débutants", court: "Anglais pro", formateur: "Grace Mensah", initiales: "GM", apprenants: "640 apprenants", niveau: "Débutant", duree: "5 h 15", prix: "Gratuit", gratuit: true, couleur: "#6D28D9" },
  { slug: "design-canva", titre: "Design graphique avec Canva", court: "Canva en pratique", formateur: "Ines Houngbo", initiales: "IH", apprenants: "1 020 apprenants", niveau: "Débutant", duree: "2 h 50", prix: "Gratuit", gratuit: true, couleur: "#BE185D" },
  { slug: "gerer-petite-entreprise", titre: "Gérer sa petite entreprise", court: "Gérer sa PME", formateur: "Serge Adjovi", initiales: "SA", apprenants: "430 apprenants", niveau: "Intermédiaire", duree: "4 h 30", prix: "10 000 FCFA", gratuit: false, couleur: "#0F766E" },
  { slug: "bases-programmation", titre: "Les bases de la programmation", court: "Coder ses bases", formateur: "Marc Dossou", initiales: "MD", apprenants: "980 apprenants", niveau: "Débutant", duree: "7 h 10", prix: "8 000 FCFA", gratuit: false, couleur: "#334155" },
  { slug: "prise-de-parole", titre: "Prise de parole en public", court: "Parler en public", formateur: "Grace Mensah", initiales: "GM", apprenants: "520 apprenants", niveau: "Tous niveaux", duree: "2 h 20", prix: "Gratuit", gratuit: true, couleur: "#B45309" },
];

export const formateurs = [
  { nom: "Marc Dossou", initiales: "MD", sousTitre: "Développement web · 4 formations", couleur: "#0B6B57" },
  { nom: "Awa Koné", initiales: "AK", sousTitre: "Bureautique · 3 formations", couleur: "#1E40AF" },
  { nom: "Koffi Agbo", initiales: "KA", sousTitre: "Marketing digital · 5 formations", couleur: "#9A3412" },
  { nom: "Grace Mensah", initiales: "GM", sousTitre: "Langues · 2 formations", couleur: "#6D28D9" },
];

export type ElementBibliotheque = {
  slug: string;
  titre: string;
  court: string;
  formateur: string;
  couleur: string;
  progression: number;
  etat: "en-cours" | "pret" | "terminee";
  favori?: boolean;
};

export const maBibliotheque: ElementBibliotheque[] = [
  { slug: "site-web-de-a-a-z", titre: "Créer son site web de A à Z", court: "Site web de A à Z", formateur: "Marc Dossou", couleur: "#0B6B57", progression: 30, etat: "en-cours", favori: true },
  { slug: "anglais-professionnel", titre: "Anglais professionnel pour débutants", court: "Anglais pro", formateur: "Grace Mensah", couleur: "#6D28D9", progression: 65, etat: "en-cours" },
  { slug: "vendre-facebook-whatsapp", titre: "Vendre sur Facebook et WhatsApp", court: "Vendre en ligne", formateur: "Koffi Agbo", couleur: "#9A3412", progression: 10, etat: "en-cours" },
  { slug: "design-canva", titre: "Design graphique avec Canva", court: "Canva en pratique", formateur: "Ines Houngbo", couleur: "#BE185D", progression: 100, etat: "pret" },
  { slug: "prise-de-parole", titre: "Prise de parole en public", court: "Parler en public", formateur: "Grace Mensah", couleur: "#B45309", progression: 100, etat: "terminee" },
  { slug: "excel-bureau", titre: "Excel pour le bureau : les essentiels", court: "Excel au bureau", formateur: "Awa Koné", couleur: "#1E40AF", progression: 100, etat: "terminee" },
];