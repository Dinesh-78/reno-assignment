"use client";

import { useState, useEffect } from "react";
import { School } from "@/types/school";
import PageHeader from "@/components/ui/PageHeader";
import ErrorMessage from "@/components/ui/ErrorMessage";
import LoadingGrid from "@/components/ui/LoadingGrid";
import EmptyState from "@/components/ui/EmptyState";
import SchoolGrid from "@/components/ui/SchoolGrid";

export default function SchoolsPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/schools");
      const data = await response.json();

      if (data.success) {
        setSchools(data.schools);
      } else {
        setError(data.message || "Failed to fetch schools");
      }
    } catch (err) {
      console.error("Error fetching schools:", err);
      setError("Failed to fetch schools. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Schools Directory"
        subtitle="Discover schools in your area"
        actions={[
          { href: "/", label: "Home", variant: "secondary" },
          { href: "/addschool", label: "Add School", variant: "primary" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && <ErrorMessage message={error} onRetry={fetchSchools} />}

        {loading ? (
          <LoadingGrid />
        ) : schools.length === 0 ? (
          <EmptyState
            title="No schools found"
            description="There are no schools in the database yet. Be the first to add one!"
            actionLabel="Add First School"
            actionHref="/addschool"
          />
        ) : (
          <SchoolGrid schools={schools} />
        )}
      </div>
    </div>
  );
}
