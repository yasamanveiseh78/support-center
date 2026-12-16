
"use client";

import type { ReactNode } from "react";

interface CreateRequestProps {
  header: ReactNode;
  categoryNavigation: ReactNode;
  pageHeader: ReactNode;
  form: ReactNode;
}

export default function CreateRequest({
  header,
  categoryNavigation,
  pageHeader,
  form,
}: CreateRequestProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      {header}

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {categoryNavigation}
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1000px] px-3 py-6 sm:px-6 lg:px-8">
        {pageHeader}

        <section className="mt-5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          {form}
        </section>
      </main>
    </div>
  );
}
