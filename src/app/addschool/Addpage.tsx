"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schoolSchema, SchoolFormData } from "@/types/school";
import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import FormField from "@/components/ui/FormField";
import TextAreaField from "@/components/ui/TextAreaField";
import ImageUpload from "@/components/ui/ImageUpload";
import SubmitButton from "@/components/ui/SubmitButton";
import FormMessage from "@/components/ui/FormMessage";
import FormGrid from "@/components/ui/FormGrid";

export default function AddSchoolPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<SchoolFormData>({
    resolver: zodResolver(schoolSchema),
    defaultValues: {
      website: "",
      description: "",
    },
  });

  const imageFile = watch("image");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("image", file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
      setValue("image", undefined);
    }
  };

  const onSubmit = async (data: SchoolFormData) => {
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const formData = new FormData();

      // Append all form fields
      Object.entries(data).forEach(([key, value]) => {
        if (key === "image" && value instanceof File) {
          formData.append("image", value);
        } else if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });

      const response = await fetch("/api/schools", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitMessage({ type: "success", text: result.message });
        reset();
        setImagePreview(null);
        // Scroll to top to show success message
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setSubmitMessage({
          type: "error",
          text: result.message || "Failed to add school",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitMessage({
        type: "error",
        text: "Failed to add school. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Add New School"
        subtitle="Fill in the details to add a new school to the database"
        actions={[
          { href: "/", label: "Home", variant: "secondary" },
          { href: "/schools", label: "View Schools", variant: "secondary" },
        ]}
      />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow-xl rounded-lg p-6 sm:p-8">
          {submitMessage && (
            <FormMessage
              type={submitMessage.type}
              message={submitMessage.text}
            />
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              label="School Name"
              name="name"
              type="text"
              placeholder="Enter school name"
              required
              error={errors.name}
              register={register}
            />

            <FormField
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter email address"
              required
              error={errors.email}
              register={register}
            />

            <FormField
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="Enter phone number"
              required
              error={errors.phone}
              register={register}
            />

            <TextAreaField
              label="Address"
              name="address"
              placeholder="Enter full address"
              required
              error={errors.address}
              register={register}
              rows={3}
            />

            <FormGrid columns={3}>
              <FormField
                label="City"
                name="city"
                placeholder="City"
                required
                error={errors.city}
                register={register}
              />
              <FormField
                label="State"
                name="state"
                placeholder="State"
                required
                error={errors.state}
                register={register}
              />
              <FormField
                label="ZIP Code"
                name="zipCode"
                placeholder="ZIP"
                required
                error={errors.zipCode}
                register={register}
              />
            </FormGrid>

            <FormField
              label="Website"
              name="website"
              type="url"
              placeholder="https://www.example.com"
              error={errors.website}
              register={register}
            />

            <FormGrid columns={2}>
              <FormField
                label="Established Year"
                name="establishedYear"
                type="number"
                placeholder="2000"
                required
                error={errors.establishedYear}
                register={register}
                registerOptions={{ valueAsNumber: true }}
                min="1800"
                max={new Date().getFullYear()}
              />
              <FormField
                label="Student Capacity"
                name="studentCapacity"
                type="number"
                placeholder="500"
                required
                error={errors.studentCapacity}
                register={register}
                registerOptions={{ valueAsNumber: true }}
                min="1"
                max="10000"
              />
            </FormGrid>

            <TextAreaField
              label="Description"
              name="description"
              placeholder="Enter a brief description of the school"
              error={errors.description}
              register={register}
              rows={4}
              maxLength={500}
            />

            <ImageUpload
              label="School Image"
              name="image"
              error={errors.image}
              imagePreview={imagePreview}
              onChange={handleImageChange}
            />

            <SubmitButton
              isSubmitting={isSubmitting}
              loadingText="Adding School..."
              submitText="Add School"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
