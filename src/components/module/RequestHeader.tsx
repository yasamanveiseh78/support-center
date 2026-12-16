
import { LuInbox } from "react-icons/lu";

interface RequestHeaderProps {
  totalItems?: number;
}

export default function RequestHeader({
  totalItems = 0,
}: RequestHeaderProps) {
  return (
    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <LuInbox size={20} className="text-blue-600" />

          <h1 className="text-xl font-bold text-slate-800">
            All Requests
          </h1>
        </div>

        <p className="mt-1 text-xs text-slate-500">
          Manage and track all your support requests in one place.
        </p>
      </div>

      <p className="text-xs text-slate-500">
        Total Requests:
        <span className="ml-1 font-bold text-slate-800">
          {totalItems.toLocaleString()}
        </span>
      </p>
    </div>
  );
}
