import SchoolCardSkeleton from "./SchoolCardSkeleton";

interface LoadingGridProps {
  itemCount?: number;
  showResultsCount?: boolean;
}

export default function LoadingGrid({
  itemCount = 8,
  showResultsCount = true,
}: LoadingGridProps) {
  return (
    <div>
      {/* Results count skeleton */}
      {showResultsCount && (
        <div className="mb-6">
          <div className="h-6 bg-gray-300 rounded w-48 animate-pulse"></div>
        </div>
      )}

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: itemCount }).map((_, index) => (
          <SchoolCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
