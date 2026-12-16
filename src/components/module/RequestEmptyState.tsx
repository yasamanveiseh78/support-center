
import { LuInbox } from "react-icons/lu";

interface RequestEmptyStateProps {
  title?: string;
  description?: string;
}

export default function RequestEmptyState({
  title = "No requests found",
  description = "There are no requests matching your current filters.",
}: RequestEmptyStateProps) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center px-4 py-10 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
        <LuInbox size={30} className="text-slate-400" />
      </div>

      <h3 className="text-sm font-semibold text-slate-800">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-xs leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}
