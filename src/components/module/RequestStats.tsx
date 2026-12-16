
import {
  LuInbox,
  LuMail,
  LuClock3,
  LuMessageCircle,
  LuCircleCheck,
} from "react-icons/lu";

interface RequestStatsProps {
  counts: {
    all: number;
    unread: number;
    open: number;
    in_process: number;
    need_reply: number;
    closed: number;
  };
}

const statsConfig = [
  {
    key: "all",
    label: "All Requests",
    icon: LuInbox,
    color: "text-blue-600",
    background: "bg-blue-50",
  },
  {
    key: "unread",
    label: "Unread",
    icon: LuMail,
    color: "text-purple-600",
    background: "bg-purple-50",
  },
  {
    key: "open",
    label: "Open",
    icon: LuClock3,
    color: "text-amber-600",
    background: "bg-amber-50",
  },
  {
    key: "in_process",
    label: "In Process",
    icon: LuMessageCircle,
    color: "text-sky-600",
    background: "bg-sky-50",
  },
  {
    key: "need_reply",
    label: "Need Reply",
    icon:   LuCircleCheck,
    color: "text-green-600",
    background: "bg-green-50",
  },
] as const;

export default function RequestStats({ counts }: RequestStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {statsConfig.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.key}
            className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${stat.background} ${stat.color}`}
            >
              <Icon size={19} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-[11px] text-slate-500">
                {stat.label}
              </p>

              <p className="mt-1 text-lg font-bold text-slate-800">
                {counts[stat.key].toLocaleString()}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
