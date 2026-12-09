export const apprendre = [
  "Comprendre le fonctionnement d’un site",
  "Écrire tes premières pages HTML",
  "Mettre en forme avec le CSS",
  "Publier ton site en ligne",
];

export const modules = [
  {
    titre: "Module 1 · Les bases",
    info: "4 leçons · 31 min",
    lecons: [
      { titre: "Introduction", duree: "Aperçu gratuit", apercu: true },
      { titre: "Les outils", duree: "Aperçu gratuit", apercu: true },
      { titre: "Le navigateur", duree: "6 min", apercu: false },
      { titre: "Première page", duree: "12 min", apercu: false },
    ],
  },
  {
    titre: "Module 2 · La mise en forme",
    info: "3 leçons · 29 min",
    lecons: [
      { titre: "Le CSS", duree: "10 min", apercu: false },
      { titre: "Les couleurs", duree: "7 min", apercu: false },
      { titre: "La mise en page", duree: "12 min", apercu: false },
    ],
  },
  {
    titre: "Module 3 · Mise en ligne",
    info: "3 leçons · 26 min",
    lecons: [
      { titre: "Nom de domaine", duree: "8 min", apercu: false },
      { titre: "Hébergement", duree: "9 min", apercu: false },
      { titre: "Publier son site", duree: "9 min", apercu: false },
    ],
  },
];

export const avis = [
  {
    nom: "Fatou S.",
    note: "5 sur 5",
    texte:
      "Très clair, j’ai mis mon premier site en ligne en une semaine. L’examen avec le formateur m’a rassurée.",
  },
  {
    nom: "Jean-Paul T.",
    note: "4 sur 5",
    texte: "Bonne formation pour débuter. Les réponses aux questions arrivent vite.",
  },
];


export type EtatLecon = "faite" | "en-cours" | "a-faire";

export const programmeLecteur: {
  titre: string;
  lecons: { titre: string; duree: string; etat: EtatLecon }[];
}[] = [
  {
    titre: "Module 1 · Les bases",
    lecons: [
      { titre: "Introduction", duree: "5 min", etat: "faite" },
      { titre: "Les outils", duree: "8 min", etat: "faite" },
      { titre: "Le navigateur", duree: "6 min", etat: "faite" },
      { titre: "Première page", duree: "12 min", etat: "en-cours" },
    ],
  },
  {
    titre: "Module 2 · La mise en forme",
    lecons: [
      { titre: "Le CSS", duree: "10 min", etat: "a-faire" },
      { titre: "Les couleurs", duree: "7 min", etat: "a-faire" },
      { titre: "La mise en page", duree: "12 min", etat: "a-faire" },
    ],
  },
  {
    titre: "Module 3 · Mise en ligne",
    lecons: [
      { titre: "Nom de domaine", duree: "8 min", etat: "a-faire" },
      { titre: "Hébergement", duree: "9 min", etat: "a-faire" },
      { titre: "Publier son site", duree: "9 min", etat: "a-faire" },
    ],
  },
];

export const questionsExemple = [
  {
    nom: "Ibrahim B.",
    initiales: "IB",
    quand: "il y a 2 jours",
    texte: "Faut-il installer un logiciel spécial pour écrire le HTML ?",
    reponse: "Non, un éditeur gratuit comme VS Code suffit. Je le montre à la leçon 2.",
  },
  {
    nom: "Aïcha D.",
    initiales: "AD",
    quand: "il y a 5 h",
    texte: "Ma page s'affiche sans les accents, que faire ?",
  },
];