import { useQuery } from "@tanstack/react-query";

import { animalsKeys } from "@/services/animals/animals.queries";
import { getAnimals } from "@/services/animals/animals.service";
import type { SearchAnimalsParams } from "@/types/animal";

export const useAnimals = (params: SearchAnimalsParams = {}) => {
  return useQuery({
    queryKey: animalsKeys.list(params),
    queryFn: () => getAnimals(params),
  });
};
