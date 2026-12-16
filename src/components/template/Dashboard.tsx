
"use client";

import type { ReactNode } from "react";

interface DashboardProps {
  header: ReactNode;
  categoryNavigation: ReactNode;
  requestHeader: ReactNode;
  filters: ReactNode;
  tabs: ReactNode;
  requestList: ReactNode;
  pagination: ReactNode;
}

export default function Dashboard({
  header,
  categoryNavigation,
  requestHeader,
  filters,
  tabs,
  requestList,
  pagination,
}: DashboardProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      {header}

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {categoryNavigation}
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1400px] px-3 py-5 sm:px-6 lg:px-8">
        {requestHeader}

        {filters}

        {tabs}

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          {requestList}

          {pagination}
        </section>
      </main>
    </div>
  );
}
