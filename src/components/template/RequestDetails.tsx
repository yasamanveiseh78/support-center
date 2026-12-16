
"use client";

import type { ReactNode } from "react";

interface RequestDetailsProps {
  header: ReactNode;
  categoryNavigation: ReactNode;
  requestInformation: ReactNode;
  bookingInformation: ReactNode;
  messages: ReactNode;
  attachments: ReactNode;
  timeline: ReactNode;
}

export default function RequestDetails({
  header,
  categoryNavigation,
  requestInformation,
  bookingInformation,
  messages,
  attachments,
  timeline,
}: RequestDetailsProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      {header}

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {categoryNavigation}
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1400px] px-3 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {requestInformation}

            {bookingInformation}

            {messages}

            {attachments}
          </div>

          <aside className="space-y-4">
            {timeline}
          </aside>
        </div>
      </main>
    </div>
  );
}
