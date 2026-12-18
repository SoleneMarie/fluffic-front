"use client";

import { Suspense } from "react";

import MatchCTACard from "@/components/cards/CTACards/MatchCTACard";
import MainTitle from "@/components/titles/MainTitle";
import SectionTitle from "@/components/titles/SectionTitle";

import AnimalsList from "./components/AnimalsList";
import AnimalsListSkeleton from "./components/AnimalsListSkeleton";

const Animals = () => {
  const mainSubtitle = "Chaque adoption mérite une belle rencontre...";
  return (
    <div>
      <MainTitle subtitle={mainSubtitle} className="mb-6">
        Un animal vous attend. Trouvez-le.
      </MainTitle>
      <div>
        <MatchCTACard
          onClick={() => {
            alert("Match CTA clicked");
          }}
        />
      </div>

      <SectionTitle className="my-4">Faites leur connaissance</SectionTitle>
      <Suspense fallback={<AnimalsListSkeleton />}>
        <AnimalsList />
      </Suspense>
    </div>
  );
};

export default Animals;
