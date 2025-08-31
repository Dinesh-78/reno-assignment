import Link from "next/link";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: Array<{
    href: string;
    label: string;
    variant?: "primary" | "secondary";
  }>;
}

export default function PageHeader({
  title,
  subtitle,
  actions = [],
}: PageHeaderProps) {
  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            {subtitle && <p className="text-gray-600 mt-1">{subtitle}</p>}
          </div>

          {actions.length > 0 && (
            <div className="flex space-x-3">
              {actions.map((action, index) => (
                <Link
                  key={index}
                  href={action.href}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    action.variant === "primary"
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {action.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
