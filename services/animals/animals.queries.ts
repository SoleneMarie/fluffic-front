import type { SearchAnimalsParams } from "@/types/animal";

export const animalsKeys = {
  all: ["animals"] as const,

  list: (params: SearchAnimalsParams) =>
    [...animalsKeys.all, "list", params] as const,
};
