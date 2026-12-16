
"use client";

import {
  LuChevronLeft,
  LuChevronRight,
  LuChevronsLeft,
  LuChevronsRight,
} from "react-icons/lu";

interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 0) return null;

  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  const getVisiblePages = () => {
    const pages: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const buttonClass =
    "flex h-8 min-w-8 items-center justify-center rounded-md border border-slate-200 text-xs text-slate-600 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row">
      <p className="text-[11px] text-slate-500">
        Showing{" "}
        <span className="font-semibold text-slate-700">
          {startItem.toLocaleString()} - {endItem.toLocaleString()}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-slate-700">
          {totalItems.toLocaleString()}
        </span>{" "}
        requests
      </p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          className={buttonClass}
          onClick={() => onPageChange(1)}
          disabled={page === 1}
          aria-label="First page"
        >
          <LuChevronsLeft size={15} />
        </button>

        <button
          type="button"
          className={buttonClass}
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
        >
          <LuChevronLeft size={15} />
        </button>

        {getVisiblePages().map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            className={`h-8 min-w-8 rounded-md border px-2 text-xs transition ${
              page === pageNumber
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 text-slate-600 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            {pageNumber}
          </button>
        ))}

        <button
          type="button"
          className={buttonClass}
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
        >
          <LuChevronRight size={15} />
        </button>

        <button
          type="button"
          className={buttonClass}
          onClick={() => onPageChange(totalPages)}
          disabled={page === totalPages}
          aria-label="Last page"
        >
          <LuChevronsRight size={15} />
        </button>
      </div>
    </div>
  );
}
