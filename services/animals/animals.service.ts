import type { PaginatedAnimals, SearchAnimalsParams } from "@/types/animal";

export async function getAnimals(
  params: SearchAnimalsParams = {},
): Promise<PaginatedAnimals> {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      if (Array.isArray(value)) {
        value.forEach((item) => searchParams.append(key, String(item)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });

  const queryString = searchParams.toString();
  const url = queryString ? `/api/animals?${queryString}` : "/api/animals";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération des animaux");
  }

  return response.json();
}
