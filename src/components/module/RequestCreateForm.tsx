
"use client";

import { useState } from "react";
import type { SupportMetadata } from "@/types/support";
import { LuSend } from "react-icons/lu";

interface RequestCreateFormProps {
  metadata: SupportMetadata;
  onSubmit: (data: {
    category: string;
    type: string;
    priority: string;
    subject: string;
    poNumber: string;
    description: string;
  }) => void;
  isSubmitting?: boolean;
}

export default function RequestCreateForm({
  metadata,
  onSubmit,
  isSubmitting = false,
}: RequestCreateFormProps) {
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [priority, setPriority] = useState("medium");
  const [subject, setSubject] = useState("");
  const [poNumber, setPoNumber] = useState("");
  const [description, setDescription] = useState("");

  const selectedCategory = metadata.categories.find(
    (item) => item.value === category
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSubmit({
      category,
      type,
      priority,
      subject: subject.trim(),
      poNumber: poNumber.trim(),
      description: description.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Category *
          </label>
          <select
            required
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setType("");
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="">Select category</option>
            {metadata.categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Request Type *
          </label>
          <select
            required
            value={type}
            onChange={(event) => setType(event.target.value)}
            disabled={!selectedCategory}
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500 disabled:bg-slate-50"
          >
            <option value="">Select type</option>
            {selectedCategory?.types.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Priority *
          </label>
          <select
            required
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            {metadata.priorities.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Subject *
          </label>
          <input
            required
            minLength={5}
            maxLength={120}
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            placeholder="Enter request subject"
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            PO Number *
          </label>
          <input
            required
            value={poNumber}
            onChange={(event) => setPoNumber(event.target.value)}
            placeholder="Enter PO number"
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Description *
        </label>
        <textarea
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Describe your request..."
          className="w-full resize-y rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LuSend size={16} />
          {isSubmitting ? "Submitting..." : "Create Request"}
        </button>
      </div>
    </form>
  );
}
