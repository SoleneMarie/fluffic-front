import { render, screen } from "@testing-library/react";
import { useSearchParams } from "next/navigation";

import { useAnimals } from "@/hooks/animals/useAnimals";

import AnimalsList from "./AnimalsList";

jest.mock("@/hooks/animals/useAnimals");
jest.mock("next/navigation");

jest.mock("@/components/cards/AnimalCards/AnimalCardSkeleton", () => ({
  __esModule: true,
  default: () => <div data-testid="animal-card-skeleton" />,
}));

describe("AnimalsList", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    jest.mocked(useSearchParams).mockReturnValue({
      get: () => null,
    } as unknown as ReturnType<typeof useSearchParams>);
  });

  it("should display skeletons while loading", () => {
    jest.mocked(useAnimals).mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    } as ReturnType<typeof useAnimals>);

    render(<AnimalsList />);

    expect(screen.getAllByTestId("animal-card-skeleton")).toHaveLength(12);
  });

  it("should display an error message when the request fails", () => {
    jest.mocked(useAnimals).mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    } as ReturnType<typeof useAnimals>);

    render(<AnimalsList />);

    expect(screen.getByTestId("animals-error")).toHaveAttribute(
      "role",
      "alert",
    );
  });

  it("should display a fallback message when no data is available", () => {
    jest.mocked(useAnimals).mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
    } as ReturnType<typeof useAnimals>);

    render(<AnimalsList />);

    expect(screen.getByTestId("animals-no-data")).toHaveAttribute(
      "role",
      "status",
    );
  });

  it("should display a message when the animals list is empty", () => {
    jest.mocked(useAnimals).mockReturnValue({
      data: {
        animals: [],
        total: 0,
        page: 1,
        limit: 12,
        totalPages: 0,
      },
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useAnimals>);

    render(<AnimalsList />);

    expect(screen.getByTestId("animals-empty")).toHaveAttribute(
      "role",
      "status",
    );
  });
});
