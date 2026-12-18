import { AnimalGenders, AnimalSpecies, AnimalTags } from "@/enums/animals";

export const animalGenderLabels: Record<AnimalGenders, string> = {
  [AnimalGenders.MALE]: "Mâle",
  [AnimalGenders.FEMALE]: "Femelle",
};

export const animalSpeciesLabels: Record<AnimalSpecies, string> = {
  [AnimalSpecies.DOG]: "Chien",
  [AnimalSpecies.CAT]: "Chat",
  [AnimalSpecies.RABBIT]: "Lapin",
  [AnimalSpecies.GUINEA_PIG]: "Cochon d'Inde",
  [AnimalSpecies.FERRET]: "Furet",
  [AnimalSpecies.MOUSE]: "Souris",
  [AnimalSpecies.RAT]: "Rat",
  [AnimalSpecies.HORSE]: "Cheval",
  [AnimalSpecies.GOAT]: "Chèvre",
  [AnimalSpecies.SHEEP]: "Mouton",
  [AnimalSpecies.BIRD]: "Oiseau",
  [AnimalSpecies.FISH]: "Poisson",
};

type GenderedLabel = {
  [AnimalGenders.MALE]: string;
  [AnimalGenders.FEMALE]: string;
};

export const animalTagLabels: Record<AnimalTags, GenderedLabel> = {
  [AnimalTags.AFFECTIONATE]: {
    [AnimalGenders.MALE]: "Affectueux",
    [AnimalGenders.FEMALE]: "Affectueuse",
  },
  [AnimalTags.INDEPENDENT]: {
    [AnimalGenders.MALE]: "Indépendant",
    [AnimalGenders.FEMALE]: "Indépendante",
  },
  [AnimalTags.SOCIABLE]: {
    [AnimalGenders.MALE]: "Sociable",
    [AnimalGenders.FEMALE]: "Sociable",
  },
  [AnimalTags.SHY]: {
    [AnimalGenders.MALE]: "Timide",
    [AnimalGenders.FEMALE]: "Timide",
  },
  [AnimalTags.INTELLIGENT]: {
    [AnimalGenders.MALE]: "Intelligent",
    [AnimalGenders.FEMALE]: "Intelligente",
  },
  [AnimalTags.CURIOUS]: {
    [AnimalGenders.MALE]: "Curieux",
    [AnimalGenders.FEMALE]: "Curieuse",
  },
  [AnimalTags.PLAYFUL]: {
    [AnimalGenders.MALE]: "Joueur",
    [AnimalGenders.FEMALE]: "Joueuse",
  },
  [AnimalTags.CALM]: {
    [AnimalGenders.MALE]: "Calme",
    [AnimalGenders.FEMALE]: "Calme",
  },
  [AnimalTags.ENERGETIC]: {
    [AnimalGenders.MALE]: "Dynamique",
    [AnimalGenders.FEMALE]: "Dynamique",
  },
  [AnimalTags.GENTLE]: {
    [AnimalGenders.MALE]: "Doux",
    [AnimalGenders.FEMALE]: "Douce",
  },
  [AnimalTags.MISCHIEVOUS]: {
    [AnimalGenders.MALE]: "Coquin",
    [AnimalGenders.FEMALE]: "Coquine",
  },
  [AnimalTags.QUIET]: {
    [AnimalGenders.MALE]: "Discret",
    [AnimalGenders.FEMALE]: "Discrète",
  },
  [AnimalTags.FEARFUL]: {
    [AnimalGenders.MALE]: "Craintif",
    [AnimalGenders.FEMALE]: "Craintive",
  },
  [AnimalTags.CONFIDENT]: {
    [AnimalGenders.MALE]: "Confiant",
    [AnimalGenders.FEMALE]: "Confiante",
  },
  [AnimalTags.PROTECTIVE]: {
    [AnimalGenders.MALE]: "Protecteur",
    [AnimalGenders.FEMALE]: "Protectrice",
  },
  [AnimalTags.STUBBORN]: {
    [AnimalGenders.MALE]: "Têtu",
    [AnimalGenders.FEMALE]: "Têtue",
  },
  [AnimalTags.SENSITIVE]: {
    [AnimalGenders.MALE]: "Sensible",
    [AnimalGenders.FEMALE]: "Sensible",
  },
  [AnimalTags.ADVENTUROUS]: {
    [AnimalGenders.MALE]: "Aventurier",
    [AnimalGenders.FEMALE]: "Aventurière",
  },
  [AnimalTags.TERRITORIAL]: {
    [AnimalGenders.MALE]: "Territorial",
    [AnimalGenders.FEMALE]: "Territoriale",
  },
  [AnimalTags.CUDDLY]: {
    [AnimalGenders.MALE]: "Câlin",
    [AnimalGenders.FEMALE]: "Câline",
  },
  [AnimalTags.OBEDIENT]: {
    [AnimalGenders.MALE]: "Obéissant",
    [AnimalGenders.FEMALE]: "Obéissante",
  },
  [AnimalTags.GREEDY]: {
    [AnimalGenders.MALE]: "Gourmand",
    [AnimalGenders.FEMALE]: "Gourmande",
  },
  [AnimalTags.VOCAL]: {
    [AnimalGenders.MALE]: "Bavard",
    [AnimalGenders.FEMALE]: "Bavarde",
  },
  [AnimalTags.CLINGY]: {
    [AnimalGenders.MALE]: "Pot de colle",
    [AnimalGenders.FEMALE]: "Pot de colle",
  },
  [AnimalTags.CAUTIOUS]: {
    [AnimalGenders.MALE]: "Méfiant",
    [AnimalGenders.FEMALE]: "Méfiante",
  },
  [AnimalTags.SILLY]: {
    [AnimalGenders.MALE]: "Farceur",
    [AnimalGenders.FEMALE]: "Farceuse",
  },
};

export const getAnimalTagLabel = (
  tag: AnimalTags,
  gender: AnimalGenders,
): string => animalTagLabels[tag][gender];
