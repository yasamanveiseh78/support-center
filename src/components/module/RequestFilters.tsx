
"use client";

import {
  LuSlidersHorizontal,
  LuChevronDown,
  LuChevronUp,
  LuSearch,
  LuRotateCcw,
  LuCalendarDays,
} from "react-icons/lu";

import type { SupportMetadata } from "@/types/support";

interface RequestFiltersProps {
  metadata?: SupportMetadata;
  category: string;
  status: string;
  fromDate: string;
  toDate: string;
  reference: string;
  priority: string;
  type: string;
  setCategory: (value: string) => void;
  setStatus: (value: string) => void;
  setFromDate: (value: string) => void;
  setToDate: (value: string) => void;
  setReference: (value: string) => void;
  setPriority: (value: string) => void;
  setType: (value: string) => void;
  filtersOpen: boolean;
  setFiltersOpen: (value: boolean) => void;
  applyFilters: () => void;
  resetFilters: () => void;
}

export default function RequestFilters({
  metadata,
  category,
  status,
  fromDate,
  toDate,
  reference,
  priority,
  type,
  setCategory,
  setStatus,
  setFromDate,
  setToDate,
  setReference,
  setPriority,
  setType,
  filtersOpen,
  setFiltersOpen,
  applyFilters,
  resetFilters,
}: RequestFiltersProps) {
  const selectedCategory = metadata?.categories.find(
    (item) => item.value === category
  );

  const selectedTypes = category
    ? selectedCategory?.types ?? []
    : metadata?.categories.flatMap((item) => item.types) ?? [];

  const selectClass =
    "h-9 w-full appearance-none rounded-md border border-slate-200 bg-white px-2 pr-7 text-[11px] text-slate-700 outline-none focus:border-blue-500 sm:h-10 sm:px-3 sm:pr-8 sm:text-xs";

  const labelClass =
    "mb-1 block text-[10px] font-semibold text-slate-700 sm:mb-1.5 sm:text-xs";

  const actionButtonClass =
    "flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-[11px] font-semibold text-slate-600 shadow-[0_2px_3px_rgba(15,23,42,0.12)] transition-all duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-[0_3px_6px_rgba(37,99,235,0.25)] active:translate-y-px active:shadow-none sm:h-10 sm:gap-2 sm:text-xs";

  return (
    <section className="mb-4 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      {/* Filter Header */}
      <button
        type="button"
        onClick={() => setFiltersOpen(!filtersOpen)}
        aria-expanded={filtersOpen}
        className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-3 text-left sm:px-4"
      >
        <span className="flex items-center gap-2 text-xs font-semibold text-slate-800 sm:text-sm">
          <LuSlidersHorizontal size={17} />
          Filters
        </span>

        {filtersOpen ? (
          <LuChevronUp size={18} className="text-slate-500" />
        ) : (
          <LuChevronDown size={18} className="text-slate-500" />
        )}
      </button>

      {filtersOpen && (
        <div className="grid grid-cols-2 gap-2 p-2 sm:grid-cols-2 sm:gap-3 sm:p-3 lg:grid-cols-4">
          {/* Category */}
          <div className="min-w-0">
            <label className={labelClass}>Category</label>
            <div className="relative">
              <select
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                  setType("");
                }}
                className={selectClass}
              >
                <option value="">All Categories</option>
                {metadata?.categories.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              <LuChevronDown
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 sm:right-3"
                size={14}
              />
            </div>
          </div>

          {/* Status */}
          <div className="min-w-0">
            <label className={labelClass}>Status</label>
            <div className="relative">
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className={selectClass}
              >
                <option value="">All Statuses</option>
                {metadata?.statuses.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              <LuChevronDown
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 sm:right-3"
                size={14}
              />
            </div>
          </div>

          {/* Priority */}
          <div className="min-w-0">
            <label className={labelClass}>Priority</label>
            <div className="relative">
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className={selectClass}
              >
                <option value="">All Priorities</option>
                {metadata?.priorities.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              <LuChevronDown
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 sm:right-3"
                size={14}
              />
            </div>
          </div>

          {/* Type */}
          <div className="min-w-0">
            <label className={labelClass}>Type</label>
            <div className="relative">
              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
                className={selectClass}
              >
                <option value="">All Types</option>
                {selectedTypes.map((item, index) => (
                  <option key={`${item.value}-${index}`} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              <LuChevronDown
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 sm:right-3"
                size={14}
              />
            </div>
          </div>

          {/* Creation Date */}
          <div className="col-span-2 min-w-0">
            <label className={labelClass}>Creation Date</label>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="relative min-w-0 flex-1">
                <LuCalendarDays
                  className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3"
                  size={13}
                />
                <input
                  type="date"
                  value={fromDate}
                  min={metadata?.dateRange.from}
                  max={toDate || metadata?.dateRange.to}
                  onChange={(event) => setFromDate(event.target.value)}
                  className="h-9 w-full rounded-md border border-slate-200 bg-white pl-7 pr-1 text-[10px] text-slate-700 outline-none focus:border-blue-500 sm:h-10 sm:pl-9 sm:pr-2 sm:text-xs"
                />
              </div>

              <span className="text-[10px] text-slate-400 sm:text-xs">
                To
              </span>

              <div className="relative min-w-0 flex-1">
                <LuCalendarDays
                  className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3"
                  size={13}
                />
                <input
                  type="date"
                  value={toDate}
                  min={fromDate || metadata?.dateRange.from}
                  max={metadata?.dateRange.to}
                  onChange={(event) => setToDate(event.target.value)}
                  className="h-9 w-full rounded-md border border-slate-200 bg-white pl-7 pr-1 text-[10px] text-slate-700 outline-none focus:border-blue-500 sm:h-10 sm:pl-9 sm:pr-2 sm:text-xs"
                />
              </div>
            </div>
          </div>

          {/* Reference */}
          <div className="col-span-2 min-w-0">
            <label className={labelClass}>Reference / PO</label>
            <div className="relative">
              <LuSearch
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3"
                size={15}
              />
              <input
                type="text"
                value={reference}
                onChange={(event) => setReference(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") applyFilters();
                }}
                placeholder="Enter Reference / PO"
                className="h-9 w-full rounded-md border border-slate-200 bg-white pl-8 pr-2 text-[11px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-blue-500 sm:h-10 sm:pl-9 sm:pr-3 sm:text-xs"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="col-span-2 flex items-end gap-2 lg:col-span-4">
            <button
              type="button"
              onClick={applyFilters}
              className={actionButtonClass}
            >
              <LuSearch size={15} />
              Search
            </button>

            <button
              type="button"
              onClick={resetFilters}
              className={actionButtonClass}
            >
              <LuRotateCcw size={14} />
              Reset
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
