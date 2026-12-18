"use client";

import MatchCTACard from "@/components/cards/CTACards/MatchCTACard";
import MainTitle from "@/components/titles/MainTitle";
import SectionTitle from "@/components/titles/SectionTitle";

import AnimalsList from "./AnimalsList";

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
      <AnimalsList />
    </div>
  );
};

export default Animals;
