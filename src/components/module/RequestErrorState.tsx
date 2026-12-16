
"use client";

import { LuCircleAlert, LuRefreshCw } from "react-icons/lu";

interface RequestErrorStateProps {
  message?: string;
  onRetry: () => void;
  isRetrying?: boolean;
}

export default function RequestErrorState({
  message = "Something went wrong while loading requests.",
  onRetry,
  isRetrying = false,
}: RequestErrorStateProps) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center px-4 py-10 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
        <LuCircleAlert size={30} className="text-red-500" />
      </div>

      <h3 className="text-sm font-semibold text-slate-800">
        Unable to load requests
      </h3>

      <p className="mt-2 max-w-sm text-xs leading-6 text-slate-500">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="mt-5 flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <LuRefreshCw
          size={14}
          className={isRetrying ? "animate-spin" : ""}
        />
        {isRetrying ? "Retrying..." : "Try Again"}
      </button>
    </div>
  );
}
