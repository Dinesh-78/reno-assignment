interface FormMessageProps {
  type: "success" | "error";
  message: string;
}

export default function FormMessage({ type, message }: FormMessageProps) {
  return (
    <div
      className={`mb-6 p-4 rounded-md ${
        type === "success"
          ? "bg-green-50 border border-green-200 text-green-800"
          : "bg-red-50 border border-red-200 text-red-800"
      }`}
    >
      {message}
    </div>
  );
}
