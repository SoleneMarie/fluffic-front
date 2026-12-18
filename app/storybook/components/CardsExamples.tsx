"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import AnimalCard from "@/components/cards/AnimalCards/AnimalCard";
import AnimalCardSkeleton from "@/components/cards/AnimalCards/AnimalCardSkeleton";
import LoginCTACard from "@/components/cards/CTACards/LoginCTACard";
import MatchCTACard from "@/components/cards/CTACards/MatchCTACard";
import SectionTitle from "@/components/titles/SectionTitle";
import { AnimalGenders, AnimalSpecies, AnimalTags } from "@/enums/animals";
import { AnimalListItem } from "@/types/animal";

const mockAnimal: AnimalListItem = {
  id: "animal-1",
  name: "Chon",
  images: [
    { url: "/images/chon.png", publicId: "chon" },
    { url: "/images/refuge-nac.png", publicId: "refuge-nac" },
  ],
  location: {
    city: "La Valette-du-Var",
    postalCode: "83160",
    lat: 43.1167,
    lon: 5.9333,
  },
  tags: [AnimalTags.PLAYFUL, AnimalTags.GENTLE, AnimalTags.CUDDLY],
  dateOfBirth: "2020-06-15",
  compatibilityScore: 72,
  gender: AnimalGenders.MALE,
  species: AnimalSpecies.GUINEA_PIG,
};

const mockAnimal2: AnimalListItem = {
  id: "animal-2",
  name: "Poupette",
  images: [
    { url: "/images/poupette.png", publicId: "poupette" },
    { url: "/images/refuge-nac.png", publicId: "refuge-nac" },
  ],
  location: {
    city: "Toulon",
    postalCode: "83000",
    lat: 43.1242,
    lon: 5.928,
  },
  tags: [AnimalTags.CALM, AnimalTags.GREEDY, AnimalTags.CURIOUS],
  dateOfBirth: "2022-12-17",
  compatibilityScore: 85,
  gender: AnimalGenders.FEMALE,
  species: AnimalSpecies.RABBIT,
};

const CardExamples = () => {
  const router = useRouter();
  const [favorites, setFavorites] = useState<string[]>([]);

  const handleFavorite = (animalId: string) => {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(animalId)
        ? currentFavorites.filter((id) => id !== animalId)
        : [...currentFavorites, animalId],
    );
  };

  const handleClick = (animalId: string) => {
    alert(`Animal card clicked: ${animalId}`);
  };

  return (
    <div className="flex flex-col justify-content gap-4">
      <SectionTitle className="mb-2">
        Cartes d&apos;appel à l&apos;action
      </SectionTitle>
      <div className="flex flex-col md:flex-row gap-6 items-center pb-4">
        <MatchCTACard onClick={() => router.push("/matches")} />
        <LoginCTACard
          onLogin={() => router.push("/login?mode=login")}
          onCreateAccount={() => router.push("/login?mode=signup")}
        />
      </div>
      <SectionTitle className="mb-2">Largeur entière</SectionTitle>
      <div className="w-full">
        <MatchCTACard onClick={() => router.push("/matches")} />
      </div>
      <SectionTitle className="mb-2">Petites cartes animal</SectionTitle>
      <div className="grid grid-cols-2 min-[550px]:grid-cols-3 md:grid-cols-4 gap-4 items-stretch pb-4">
        <AnimalCard
          size="small"
          animal={mockAnimal}
          isFavorite={favorites.includes(mockAnimal.id)}
          onFavoriteClick={() => handleFavorite(mockAnimal.id)}
          onClick={() => handleClick(mockAnimal.id)}
        />
        <AnimalCard
          size="small"
          animal={mockAnimal2}
          isFavorite={favorites.includes(mockAnimal2.id)}
          onFavoriteClick={() => handleFavorite(mockAnimal2.id)}
          onClick={() => handleClick(mockAnimal2.id)}
        />
        <AnimalCardSkeleton size="small" />
      </div>

      <SectionTitle className="mb-2">Grandes cartes animal</SectionTitle>
      <div className="grid grid-cols-1 min-[500px]:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch pb-4 ">
        <AnimalCard
          size="medium"
          animal={mockAnimal}
          isFavorite={favorites.includes(mockAnimal.id)}
          onFavoriteClick={() => handleFavorite(mockAnimal.id)}
          onClick={() => handleClick(mockAnimal.id)}
        />
        <AnimalCard
          size="medium"
          animal={mockAnimal2}
          isFavorite={favorites.includes(mockAnimal2.id)}
          onFavoriteClick={() => handleFavorite(mockAnimal2.id)}
          onClick={() => handleClick(mockAnimal2.id)}
        />
        <AnimalCardSkeleton size="medium" />
      </div>
    </div>
  );
};

export default CardExamples;
