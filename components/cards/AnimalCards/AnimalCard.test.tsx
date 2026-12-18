import { fireEvent, render, screen } from "@testing-library/react";

import { AnimalGenders, AnimalSpecies, AnimalTags } from "@/enums/animals";
import { Animal } from "@/types/animal";

import AnimalCard from "./AnimalCard";

jest.mock(
  "../../indicators/CompatibilityIndicator",
  () =>
    function MockCompatibilityIndicator() {
      return <div data-testid="compatibility-indicator" />;
    },
);

jest.mock(
  "../../media/PhotoCarousel",
  () =>
    function MockPhotoCarousel({
      isFavorite,
      onFavoriteClick,
    }: {
      isFavorite: boolean;
      onFavoriteClick: () => void;
    }) {
      return (
        <div data-testid="photo-carousel">
          <button
            type="button"
            aria-label={
              isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"
            }
            onClick={(event) => {
              event.stopPropagation();
              onFavoriteClick();
            }}
          >
            Favori
          </button>
        </div>
      );
    },
);

const mockAnimal: Animal = {
  id: "animal-1",
  name: "Chon",
  description: "Un petit cochon d'Inde adorable et joueur.",
  images: [
    { url: "/images/chon.png", publicId: "chon" },
    { url: "/images/chon-2.png", publicId: "chon-2" },
  ],
  location: {
    city: "La Valette-du-Var",
    postalCode: "83160",
    lat: 43.1167,
    lon: 5.9333,
  },
  tags: [AnimalTags.PLAYFUL, AnimalTags.CUDDLY, AnimalTags.MISCHIEVOUS],
  dateOfBirth: "2024-06-17",
  compatibilityScore: 72,
  gender: AnimalGenders.MALE,
  species: AnimalSpecies.GUINEA_PIG,
  vaccinated: true,
  sterilized: false,
  adoptionFee: 30,
  adopted: false,
  organization: {
    id: "1",
    name: "Les Grandes Oreilles",
  },
  profile: {
    lifestyle: 3,
    energy: 2,
    environment: 2,
    livingSpace: 1,
    budget: 2,
    timeCommitment: 1,
    goodWithChildren: true,
    incompatibleSpecies: [AnimalSpecies.CAT],
  },
};

describe("AnimalCard", () => {
  const defaultProps = {
    size: "medium" as const,
    animal: mockAnimal,
    isFavorite: false,
    onFavoriteClick: jest.fn(),
    onClick: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-12-17T12:00:00"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("displays the animal information", () => {
    render(<AnimalCard {...defaultProps} />);

    expect(screen.getByText("Chon")).toBeInTheDocument();
    expect(screen.getByText("Cochon d'Inde")).toBeInTheDocument();
    expect(screen.getByText("2 ans et 6 mois")).toBeInTheDocument();
    expect(screen.getByText("La Valette-du-Var")).toBeInTheDocument();
  });

  it("displays tags on medium cards", () => {
    render(<AnimalCard {...defaultProps} />);

    expect(screen.getByText("Joueur")).toBeInTheDocument();
    expect(screen.getByText("Câlin")).toBeInTheDocument();
    expect(screen.getByText("Coquin")).toBeInTheDocument();
  });

  it("does not display tags on small cards", () => {
    render(<AnimalCard {...defaultProps} size="small" />);

    expect(screen.queryByText("Joueur")).not.toBeInTheDocument();
    expect(screen.queryByText("Câlin")).not.toBeInTheDocument();
    expect(screen.queryByText("Coquin")).not.toBeInTheDocument();
  });

  it("displays feminine tags for female animals", () => {
    const femaleAnimal = {
      ...mockAnimal,
      gender: AnimalGenders.FEMALE,
    };

    render(<AnimalCard {...defaultProps} animal={femaleAnimal} />);

    expect(screen.getByText("Joueuse")).toBeInTheDocument();
    expect(screen.getByText("Câline")).toBeInTheDocument();
    expect(screen.getByText("Coquine")).toBeInTheDocument();
  });

  it("calls onClick when the card is clicked", () => {
    render(<AnimalCard {...defaultProps} />);

    fireEvent.click(screen.getByText("Chon"));

    expect(defaultProps.onClick).toHaveBeenCalledTimes(1);
  });

  it("displays compatibility on medium cards", () => {
    render(<AnimalCard {...defaultProps} size="medium" />);

    expect(screen.getByTestId("compatibility-indicator")).toBeInTheDocument();
  });

  it("does not display compatibility on small cards", () => {
    render(<AnimalCard {...defaultProps} size="small" />);

    expect(
      screen.queryByTestId("compatibility-indicator"),
    ).not.toBeInTheDocument();
  });

  it("calls onFavoriteClick without triggering the card click", () => {
    render(<AnimalCard {...defaultProps} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Ajouter aux favoris" }),
    );

    expect(defaultProps.onFavoriteClick).toHaveBeenCalledTimes(1);
    expect(defaultProps.onClick).not.toHaveBeenCalled();
  });
});
