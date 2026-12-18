import AnimalCardSkeleton from "@/components/cards/AnimalCards/AnimalCardSkeleton";

const AnimalsListSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: 12 }).map((_, index) => (
      <AnimalCardSkeleton key={index} size="medium" />
    ))}
  </div>
);

export default AnimalsListSkeleton;
