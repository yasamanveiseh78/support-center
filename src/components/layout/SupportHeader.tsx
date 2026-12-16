
"use client";

import {
  FiMenu,
  FiHeadphones,
  FiSearch,
  FiBell,
  FiChevronDown,
} from "react-icons/fi";

export default function SupportHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-4 px-4 md:px-6">

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            aria-label="Open menu"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          >
            <FiMenu size={21} />
          </button>

          <div className="flex items-center gap-2">
            <FiHeadphones className="text-blue-700" size={29} />

            <div>
              <h1 className="text-base font-bold text-slate-900">
                Support Center
              </h1>
              <p className="hidden text-[10px] text-slate-500 sm:block">
                Manage and track your support requests
              </p>
            </div>
          </div>
        </div>

        <div className="hidden max-w-md flex-1 md:block">
          <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3">
            <FiSearch className="shrink-0 text-slate-400" size={17} />
            <input
              type="text"
              placeholder="Search bookings, requests, customers..."
              className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
            />
            <span className="shrink-0 text-[10px] text-slate-400">
              Ctrl + K
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          >
            <FiBell size={20} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-50"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
              AN
            </span>

            <span className="hidden text-left sm:block">
              <span className="block text-xs font-semibold text-slate-800">
                Ali Reza
              </span>
              <span className="block text-[10px] text-slate-500">
                Support Agent
              </span>
            </span>

            <FiChevronDown className="hidden text-slate-400 sm:block" size={15} />
          </button>
        </div>

      </div>
    </header>
  );
}
