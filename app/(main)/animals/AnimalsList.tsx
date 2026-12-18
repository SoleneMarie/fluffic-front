"use client";

import { useSearchParams } from "next/navigation";

import AnimalCard from "@/components/cards/AnimalCards/AnimalCard";
import AnimalCardSkeleton from "@/components/cards/AnimalCards/AnimalCardSkeleton";
import { useAnimals } from "@/hooks/animals/useAnimals";

const AnimalsList = () => {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 12);

  const { data, isLoading, isError } = useAnimals({ page, limit });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 12 }).map((_, index) => (
          <AnimalCardSkeleton key={index} size="medium" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p role="alert" data-testid="animals-error">
        Oups ! Nos petits protégés sont momentanément injoignables.
      </p>
    );
  }

  if (!data) {
    return (
      <p role="status" data-testid="animals-no-data">
        Aucune donnée disponible pour le moment.
      </p>
    );
  }

  if (data.animals.length === 0) {
    return (
      <p role="status" data-testid="animals-empty">
        Aucun animal ne correspond à tes critères. Essaie de modifier tes
        filtres !
      </p>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.animals.map((animal) => (
          <AnimalCard
            key={animal.id}
            size="medium"
            animal={animal}
            isFavorite={false}
            onFavoriteClick={() => {
              alert(`Favorite clicked for animal: ${animal.id}`);
            }}
            onClick={() => {
              alert(`Animal card clicked: ${animal.id}`);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimalsList;
