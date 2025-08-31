import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";

interface TextAreaFieldProps {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  error?: FieldError | Merge<FieldError, FieldErrorsImpl<any>>;
  register: any;
  rows?: number;
  maxLength?: number;
  className?: string;
}

function getErrorMessage(
  error: FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined
): string {
  if (!error) return "";
  if (typeof error === "string") return error;
  return (error as FieldError).message || "This field is required";
}

export default function TextAreaField({
  label,
  name,
  placeholder,
  required = false,
  error,
  register,
  rows = 3,
  maxLength,
  className = "",
}: TextAreaFieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label} {required && "*"}
      </label>
      <textarea
        id={name}
        rows={rows}
        {...register(name)}
        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        placeholder={placeholder}
        maxLength={maxLength}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{getErrorMessage(error)}</p>
      )}
    </div>
  );
}
