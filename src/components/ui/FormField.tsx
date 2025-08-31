import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";

interface FormFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "tel" | "url" | "number";
  placeholder?: string;
  required?: boolean;
  error?: FieldError | Merge<FieldError, FieldErrorsImpl<any>>;
  register: any;
  registerOptions?: any;
  min?: string | number;
  max?: string | number;
  className?: string;
}

function getErrorMessage(
  error: FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined
): string {
  if (!error) return "";
  if (typeof error === "string") return error;
  return (error as FieldError).message || "This field is required";
}

export default function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  error,
  register,
  registerOptions,
  min,
  max,
  className = "",
}: FormFieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label} {required && "*"}
      </label>
      <input
        type={type}
        id={name}
        {...register(name, registerOptions)}
        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        placeholder={placeholder}
        min={min}
        max={max}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{getErrorMessage(error)}</p>
      )}
    </div>
  );
}
