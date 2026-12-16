
import type { TimelineEvent } from "@/types/support";
import { LuHistory, LuCircle } from "react-icons/lu";

interface RequestTimelineProps {
  timeline: TimelineEvent[];
}

export default function RequestTimeline({
  timeline,
}: RequestTimelineProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center gap-2">
        <LuHistory size={19} className="text-blue-600" />
        <h2 className="font-semibold text-slate-800">
          Request History
        </h2>
      </div>

      {timeline.length === 0 ? (
        <p className="py-5 text-center text-sm text-slate-400">
          No history available.
        </p>
      ) : (
        <div className="relative space-y-5 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-slate-200">
          {timeline.map((event, index) => (
            <div key={`${event.event}-${index}`} className="relative flex gap-3">
              <LuCircle
                size={15}
                className="relative z-10 mt-1 shrink-0 fill-white text-blue-500"
              />

              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-700">
                  {event.event.replaceAll("_", " ")}
                </p>

                {event.status && (
                  <p className="mt-1 text-xs text-slate-500">
                    Status: {event.status}
                  </p>
                )}

                <p className="mt-1 text-xs text-slate-400">
                  {event.actor} · {new Date(event.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
