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

export const jourCreneaux = [
  { label: "Ven. 11 déc.", creneaux: [{ h: "09 h 00" }, { h: "11 h 00", pris: true }, { h: "16 h 00" }] },
  { label: "Lun. 14 déc.", creneaux: [{ h: "14 h 00" }, { h: "15 h 00" }] },
  { label: "Mar. 15 déc.", creneaux: [{ h: "10 h 00" }, { h: "10 h 30" }, { h: "17 h 00", pris: true }] },
  { label: "Mer. 16 déc.", creneaux: [{ h: "09 h 30" }] },
  { label: "Jeu. 17 déc.", creneaux: [{ h: "15 h 00" }, { h: "15 h 30" }] },
];

export const historiqueExamens = [
  { titre: "Créer son site web de A à Z", date: "28 nov. 2026", resultat: "Admis · 15/20", admis: true },
  { titre: "Excel pour le bureau", date: "12 oct. 2026", resultat: "Ajourné · peut repasser", admis: false },
];

export const rendezVous = {
  formation: "Anglais professionnel pour débutants",
  formateur: "Grace Mensah",
  initiales: "GM",
  couleur: "#6D28D9",
  quand: "Lundi 14 décembre 2026",
  horaire: "15 h 00 – 15 h 20",
  duree: "20 minutes",
  delai: "dans 4 jours",
  contactType: "Google Meet",
  contactValeur: "https://meet.google.com/abc-defg-hij",
  deroule: [
    "Vérification d’identité",
    "Questions sur le cours",
    "Mise en situation pratique",
    "Conclusion et résultat",
  ],
  conseils: [
    "Prépare une pièce d’identité à montrer au formateur.",
    "Installe-toi dans un endroit calme, avec une connexion stable.",
    "Connexion faible ? Coupe ta caméra pour garder le son.",
    "Sois prêt(e) 5 minutes avant l’heure.",
  ],
};

export const attestations = [
  {
    code: "DIP-2026-04817",
    nom: "Fatou Sow",
    titre: "Créer son site web de A à Z",
    formateur: "Marc Dossou",
    date: "28 nov. 2026",
    dateLongue: "28 novembre 2026",
    mention: "Mention Bien",
    note: "15/20",
    lecons: "10 leçons, 6 h 20",
  },
  {
    code: "DIP-2026-02291",
    nom: "Fatou Sow",
    titre: "Prise de parole en public",
    formateur: "Grace Mensah",
    date: "3 sept. 2026",
    dateLongue: "3 septembre 2026",
    mention: "Mention Très bien",
    note: "17/20",
    lecons: "6 leçons, 2 h 20",
  },
];

export const studioStats = [
  { label: "Apprenants actifs", valeur: "3 200", detail: "+180 ce mois-ci" },
  { label: "Revenus du mois", valeur: "142 500 FCFA", detail: "+12 % vs octobre" },
  { label: "Examens cette semaine", valeur: "9", detail: "3 aujourd’hui" },
  { label: "Taux de réussite", valeur: "84 %", detail: "sur 6 mois" },
];

export const studioExamens = [
  { quand: "Auj. 14 h 00", nom: "Fatou Sow", cours: "Créer son site web de A à Z", actif: true },
  { quand: "Auj. 16 h 30", nom: "Ibrahim Bello", cours: "Les bases de la programmation", actif: false },
  { quand: "Demain 10 h", nom: "Aïcha Diallo", cours: "Créer son site web de A à Z", actif: false },
];

export const studioQuestions = [
  { texte: "Ma page s’affiche sans les accents, que faire ?", meta: "Aïcha D. · Leçon 4 · il y a 5 h" },
  { texte: "Quelle différence entre div et section ?", meta: "Paul K. · Leçon 6 · hier" },
  { texte: "Le site ne s’ouvre pas sur mon téléphone", meta: "Nadia O. · Leçon 10 · hier" },
];

export const studioFormations = [
  { titre: "Créer son site web de A à Z", statut: "Publiée", prix: "Gratuit", apprenants: "1 240", note: "4,8" },
  { titre: "Les bases de la programmation", statut: "Publiée", prix: "8 000 FCFA", apprenants: "980", note: "4,7" },
  { titre: "WordPress pour les entreprises", statut: "Publiée", prix: "10 000 FCFA", apprenants: "610", note: "4,6" },
  { titre: "Sécuriser son site web", statut: "En validation", prix: "12 000 FCFA", apprenants: "0", note: "–" },
  { titre: "Introduction au référencement", statut: "Brouillon", prix: "5 000 FCFA", apprenants: "0", note: "–" },
];