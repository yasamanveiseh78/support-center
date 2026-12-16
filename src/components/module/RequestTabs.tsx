
"use client";

import {
  LuInbox,
  LuClock3,
} from "react-icons/lu";

type StatusFilter =
  | "all"
  | "unread"
  | "open"
  | "in_process"
  | "need_reply"
  | "closed";

interface RequestTabsProps {
  activeTab: StatusFilter;
  onChange: (tab: StatusFilter) => void;
  counts?: {
    all: number;
    unread: number;
    open: number;
    in_process: number;
    need_reply: number;
    closed: number;
  };
}

export default function RequestTabs({
  activeTab,
  onChange,
  counts,
}: RequestTabsProps) {
  const tabs = [
    { key: "all", label: "All Requests", count: counts?.all, icon: LuInbox },
    { key: "unread", label: "Unread", count: counts?.unread, icon: LuInbox },
    { key: "open", label: "Open", count: counts?.open, icon: LuClock3 },
    {
      key: "in_process",
      label: "In Process",
      count: counts?.in_process,
      icon: LuClock3,
    },
    {
      key: "need_reply",
      label: "Need Reply",
      count: counts?.need_reply,
      icon: LuInbox,
    },
  ] as const;

  return (
    <div className="mb-4 overflow-x-auto border-b border-slate-200">
      <div className="flex min-w-max items-center gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onChange(tab.key)}
              className={`flex items-center gap-2 border-b-[3px] px-4 py-3 text-xs font-semibold transition ${
                active
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-transparent text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={15} />
              {tab.label}
              <span className="text-[11px]">
                ({tab.count?.toLocaleString() ?? "—"})
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
