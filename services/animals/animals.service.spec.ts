import { createMockResponse } from "@/app/utils/testing/mockFetch";
import { AnimalGenders, AnimalSpecies } from "@/enums/animals";

import { getAnimals } from "./animals.service";

describe("getAnimals", () => {
  const mockFetch = jest.fn();

  global.fetch = mockFetch;

  beforeEach(() => {
    mockFetch.mockReset();
  });

  it("should call fetch with the correct URL", async () => {
    mockFetch.mockResolvedValue(createMockResponse({}));

    await getAnimals({ page: 2, limit: 10 });

    expect(mockFetch).toHaveBeenCalledWith("/api/animals?page=2&limit=10");
  });

  it("should include additional filters in the URL", async () => {
    mockFetch.mockResolvedValue(createMockResponse({}));

    await getAnimals({
      page: 1,
      limit: 10,
      gender: AnimalGenders.FEMALE,
    });

    expect(mockFetch).toHaveBeenCalledWith(
      "/api/animals?page=1&limit=10&gender=female",
    );
  });

  it("should append multiple values for array filters", async () => {
    mockFetch.mockResolvedValue(createMockResponse({}));

    await getAnimals({
      species: [AnimalSpecies.FERRET, AnimalSpecies.RAT],
    });

    expect(mockFetch).toHaveBeenCalledWith(
      "/api/animals?species=ferret&species=rat",
    );
  });

  it("should call fetch without query parameters when no filters are provided", async () => {
    mockFetch.mockResolvedValue(createMockResponse({}));

    await getAnimals();

    expect(mockFetch).toHaveBeenCalledWith("/api/animals");
  });

  it("should propagate network errors", async () => {
    mockFetch.mockRejectedValue(new Error("Network error"));

    await expect(getAnimals()).rejects.toThrow("Network error");
  });
});
