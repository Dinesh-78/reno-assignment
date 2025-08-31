import { School } from "@/types/school";
import SchoolCard from "./SchoolCard";

interface SchoolGridProps {
  schools: School[];
  showResultsCount?: boolean;
}

export default function SchoolGrid({
  schools,
  showResultsCount = true,
}: SchoolGridProps) {
  return (
    <div>
      {/* Results count */}
      {showResultsCount && (
        <div className="mb-6">
          <p className="text-gray-600">
            Showing{" "}
            <span className="font-medium text-gray-900">{schools.length}</span>
            {schools.length === 1 ? " school" : " schools"}
          </p>
        </div>
      )}

      {/* Schools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {schools.map((school) => (
          <SchoolCard key={school.id} school={school} />
        ))}
      </div>
    </div>
  );
}
