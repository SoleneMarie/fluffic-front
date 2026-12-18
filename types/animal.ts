import { AnimalGenders, AnimalSpecies, AnimalTags } from "@/enums/animals";

import {
  BudgetScore,
  EnergyScore,
  EnvironmentScore,
  LifestyleScore,
  LivingSpaceScore,
  TimeCommitmentScore,
} from "../enums/shared";
import { TLocation } from "./location";
import { OrganizationSummary } from "./organization";
import { TCloudinaryImage } from "./shared";

export type AnimalProfile = {
  lifestyle: LifestyleScore;
  energy: EnergyScore;
  environment: EnvironmentScore;
  livingSpace: LivingSpaceScore;
  budget: BudgetScore;
  timeCommitment: TimeCommitmentScore;
  goodWithChildren: boolean;
  incompatibleSpecies: AnimalSpecies[];
};

export interface Animal {
  id: string;
  name: string;
  description: string;
  images: TCloudinaryImage[];
  species: AnimalSpecies;
  gender: AnimalGenders;
  dateOfBirth: string;
  tags: AnimalTags[];
  vaccinated: boolean;
  sterilized: boolean;
  adoptionFee: number;
  adopted: boolean;
  organization: OrganizationSummary;
  location: TLocation;
  profile: AnimalProfile;
  compatibilityScore: number | undefined;
}

export interface AnimalListItem {
  id: string;
  name: string;
  images: TCloudinaryImage[];
  species: AnimalSpecies;
  gender: AnimalGenders;
  dateOfBirth: string;
  location: TLocation;
  tags: AnimalTags[];
  compatibilityScore?: number;
}

export interface PaginatedAnimals {
  animals: AnimalListItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface SearchAnimalsParams {
  page?: number;
  limit?: number;
  species?: AnimalSpecies[];
  tags?: AnimalTags[];
  gender?: AnimalGenders;
  latitude?: number;
  longitude?: number;
  radiusMeters?: number;
}
