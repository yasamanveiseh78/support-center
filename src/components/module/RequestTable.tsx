
"use client";

import Link from "next/link";
import {
  LuUserRound,
  LuEye,
  LuEllipsis,
  LuPlane,
  LuHotel,
  LuTrainFront,
  LuTicket,
} from "react-icons/lu";

import type { SupportRequest } from "@/types/support";

interface RequestTableProps {
  requests: SupportRequest[];
}

const categoryIcons = {
  flight: LuPlane,
  hotel: LuHotel,
  rail: LuTrainFront,
  other: LuTicket,
};

const categoryLabels: Record<string, string> = {
  flight: "Flight",
  hotel: "Hotel",
  rail: "Rail",
  other: "Other",
};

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

const priorityStyles: Record<string, string> = {
  low: "bg-green-50 text-green-700",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-red-50 text-red-700",
};

const statusStyles: Record<string, string> = {
  open: "bg-blue-50 text-blue-700",
  in_process: "bg-green-50 text-green-700",
  need_reply: "bg-sky-50 text-sky-700",
  closed: "bg-slate-100 text-slate-600",
};

const statusIndicatorStyles: Record<string, string> = {
  open: "bg-blue-500",
  in_process: "bg-green-500",
  need_reply: "bg-yellow-500",
  closed: "bg-red-500",
};

export default function RequestTable({ requests }: RequestTableProps) {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[900px] text-left text-xs">
          <thead className="bg-blue-50/70 text-[11px] text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Request</th>
              <th className="px-3 py-3 font-semibold">Requester</th>
              <th className="px-3 py-3 font-semibold">Category</th>
              <th className="px-3 py-3 font-semibold">Priority</th>
              <th className="px-3 py-3 font-semibold">Status</th>
              <th className="px-3 py-3 text-center font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {requests.map((request) => {
              const Icon = categoryIcons[request.category] ?? LuTicket;

              return (
                <tr
                  key={request.id}
                  className="transition-colors hover:bg-blue-50/40"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-block h-5 w-1 shrink-0 rounded-full ${
                          statusIndicatorStyles[request.status] ??
                          "bg-slate-300"
                        }`}
                      />

                      <div className="min-w-0">
                        <Link
                          href={`/requests/${request.id}`}
                          className="font-bold text-blue-700 hover:text-blue-800"
                        >
                          {request.reference}
                        </Link>

                        <p className="mt-1 max-w-[220px] truncate text-[11px] text-slate-500">
                          {request.title}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <LuUserRound
                        size={15}
                        className="shrink-0 text-slate-400"
                      />

                      <div className="min-w-0">
                        <p className="font-medium text-slate-700">
                          {request.requester.displayName}
                        </p>

                        <p className="mt-1 max-w-[160px] truncate text-[10px] text-slate-400">
                          {request.requester.agencyName}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Icon size={16} />
                      {categoryLabels[request.category] ?? request.category}
                    </div>
                  </td>

                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        priorityStyles[request.priority] ?? ""
                      }`}
                    >
                      {priorityLabels[request.priority] ?? request.priority}
                    </span>
                  </td>

                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        statusStyles[request.status] ?? ""
                      }`}
                    >
                      {statusLabels[request.status] ?? request.status}
                    </span>
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <Link
                        href={`/requests/${request.id}`}
                        aria-label={`View request ${request.reference}`}
                        title="View request"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <LuEye size={16} />
                      </Link>

                      <button
                        type="button"
                        aria-label="More options"
                        title="More options"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <LuEllipsis size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 p-3 md:hidden">
        {requests.map((request) => {
          const Icon = categoryIcons[request.category] ?? LuTicket;

          return (
            <article
              key={request.id}
              className="rounded-lg border border-slate-200 bg-white p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-2">
                  <span
                    className={`mt-0.5 inline-block h-5 w-1 shrink-0 rounded-full ${
                      statusIndicatorStyles[request.status] ??
                      "bg-slate-300"
                    }`}
                  />

                  <div className="min-w-0">
                    <Link
                      href={`/requests/${request.id}`}
                      className="text-xs font-bold text-blue-700"
                    >
                      {request.reference}
                    </Link>

                    <h3 className="mt-1 text-sm font-semibold text-slate-800">
                      {request.title}
                    </h3>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${
                    statusStyles[request.status] ?? ""
                  }`}
                >
                  {statusLabels[request.status] ?? request.status}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
                <LuUserRound size={14} className="text-slate-400" />
                <span>{request.requester.displayName}</span>
                <span className="text-slate-300">|</span>
                <span className="truncate">
                  {request.requester.agencyName}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
                <span className="flex items-center gap-1.5 text-[11px] text-slate-600">
                  <Icon size={14} />
                  {categoryLabels[request.category] ?? request.category}
                </span>

                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                    priorityStyles[request.priority] ?? ""
                  }`}
                >
                  {priorityLabels[request.priority] ?? request.priority}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                <Link
                  href={`/requests/${request.id}`}
                  className="flex items-center gap-2 text-xs font-semibold text-blue-600"
                >
                  <LuEye size={15} />
                  View Details
                </Link>

                <button
                  type="button"
                  aria-label="More options"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                >
                  <LuEllipsis size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
