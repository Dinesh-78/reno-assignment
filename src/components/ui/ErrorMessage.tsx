interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export default function ErrorMessage({
  message,
  onRetry,
  retryLabel = "Retry",
}: ErrorMessageProps) {
  return (
    <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
      <div className="flex items-center">
        <svg
          className="w-5 h-5 text-red-400 mr-3 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="text-red-800 flex-grow">{message}</p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="ml-auto px-3 py-1 text-sm bg-red-100 text-red-800 rounded hover:bg-red-200 transition-colors flex-shrink-0"
          >
            {retryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
