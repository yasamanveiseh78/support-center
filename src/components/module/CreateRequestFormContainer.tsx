
"use client";

import { useState } from "react";
import { createSupportRequest } from "@/lib/api";
import type { SupportMetadata } from "@/types/support";
import RequestCreateForm from "./RequestCreateForm";

interface CreateRequestFormContainerProps {
  metadata: SupportMetadata;
}

export default function CreateRequestFormContainer({
  metadata,
}: CreateRequestFormContainerProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(data: {
    category: string;
    type: string;
    priority: string;
    subject: string;
    poNumber: string;
    description: string;
  }) {
    try {
      setIsSubmitting(true);
      setError("");
      setSuccess(false);

      await createSupportRequest(data);

      setSuccess(true);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      {success && (
        <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          درخواست شما با موفقیت ثبت شد.
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <RequestCreateForm
        metadata={metadata}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
