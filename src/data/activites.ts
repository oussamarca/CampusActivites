export type CategorieActivite = "atelier" | "conference" | "visite" | "forum" | string;

export interface Activite {
  id: string;
  titre: string;
  categorie: CategorieActivite;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
  placesRestantes: number;
}

export const activites: Activite[] = [
  {
    id: "a1",
    titre: "Atelier Expo",
    categorie: "atelier",
    lieu: "Salle B12 - FSA Ouarzazate",
    description: "Atelier pratique de preparation et de presentation de projets etudiants.",
    capacite: 12,
    inscrits: 9,
    placesRestantes: 3,
  },
  {
    id: "a2",
    titre: "Initiation Git",
    categorie: "atelier",
    lieu: "Labo Info 02",
    description: "Decouverte du controle de version avec Git et gestion des branches.",
    capacite: 18,
    inscrits: 18,
    placesRestantes: 0,
  },
  {
    id: "a3",
    titre: "Conference IA",
    categorie: "conference",
    lieu: "Amphitheatre principal",
    description: "Conference sur les usages modernes de l'intelligence artificielle et les enjeux ethiques.",
    capacite: 60,
    inscrits: 45,
    placesRestantes: 15,
  },
  {
    id: "a4",
    titre: "Visite laboratoire",
    categorie: "visite",
    lieu: "Pole Recherche & Innovation",
    description: "Visite guidee des equipements et projets de recherche du laboratoire.",
    capacite: 15,
    inscrits: 12,
    placesRestantes: 3,
  },
  {
    id: "a5",
    titre: "UX mobile",
    categorie: "atelier",
    lieu: "Salle C04",
    description: "Bonnes pratiques d'ergonomie et d'interface pour applications mobiles.",
    capacite: 20,
    inscrits: 11,
    placesRestantes: 9,
  },
  {
    id: "a6",
    titre: "Forum stages",
    categorie: "forum",
    lieu: "Espace Atrium FSA",
    description: "Rencontre avec des entreprises partenaires pour stages et projets de fin d'etudes.",
    capacite: 80,
    inscrits: 70,
    placesRestantes: 10,
  },
];
