
import {
  LuCalendarDays,
  LuHash,
  LuFlag,
  LuCircleDot,
  LuFileText,
} from "react-icons/lu";

interface RequestInformationProps {
  reference: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  createdAt: string;
}

const statusLabels: Record<string, string> = {
  open: "Open",
  in_process: "In Process",
  need_reply: "Need Reply",
  closed: "Closed",
};

const priorityLabels: Record<string, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const statusStyles: Record<string, string> = {
  open: "bg-blue-50 text-blue-700",
  in_process: "bg-amber-50 text-amber-700",
  need_reply: "bg-purple-50 text-purple-700",
  closed: "bg-slate-100 text-slate-600",
};

const priorityStyles: Record<string, string> = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-red-50 text-red-700",
};

export default function RequestInformation({
  reference,
  title,
  description,
  status,
  priority,
  createdAt,
}: RequestInformationProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <LuHash size={16} />
            <span>{reference}</span>
          </div>

          <h1 className="text-lg font-semibold text-slate-800">
            {title}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              statusStyles[status] || "bg-slate-100 text-slate-600"
            }`}
          >
            {statusLabels[status] || status}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              priorityStyles[priority] || "bg-slate-100 text-slate-600"
            }`}
          >
            {priorityLabels[priority] || priority}
          </span>
        </div>
      </div>

      <div className="py-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700">
          <LuFileText size={17} />
          <span>Request Description</span>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          {description || "No description provided."}
        </p>
      </div>

      <div className="flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <LuCalendarDays size={15} />
        <span>Created at: {createdAt}</span>
      </div>
    </section>
  );
}
