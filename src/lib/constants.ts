export const SCHOOL_LEVELS = [
  "6ème",
  "5ème",
  "4ème",
  "3ème",
  "Seconde",
  "Première",
  "Terminale",
  "Supérieur / Université",
  "Autodidacte",
] as const;

export type AvailableSubject = {
  id: string;
  label: string;
  theme?: string; // optionnel pour classer par groupe (ex: Sciences, Lettres)
};

export const AVAILABLE_SUBJECTS: AvailableSubject[] = [
  // Sciences
  { id: "maths", label: "Mathématiques", theme: "Sciences" },
  { id: "physique", label: "Physique-Chimie", theme: "Sciences" },
  { id: "svt", label: "SVT", theme: "Sciences" },
  { id: "nsi", label: "NSI (Informatique)", theme: "Sciences" },
  // Lettres & Humaines
  { id: "francais", label: "Français", theme: "Lettres" },
  { id: "philo", label: "Philosophie", theme: "Lettres" },
  { id: "histoire", label: "Histoire-Géo", theme: "Lettres" },
  { id: "ses", label: "Sciences Éco & Sociales", theme: "Lettres" },
  // Langues
  { id: "anglais", label: "Anglais", theme: "Langues" },
  { id: "espagnol", label: "Espagnol", theme: "Langues" },
  { id: "allemand", label: "Allemand", theme: "Langues" },
];
