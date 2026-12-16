
export default function RequestLoading() {
  return (
    <div className="space-y-3 p-4" aria-label="Loading requests">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-lg border border-slate-100 p-4"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-1 items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-slate-200" />

              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/3 rounded bg-slate-200" />
                <div className="h-2.5 w-2/3 rounded bg-slate-100" />
              </div>
            </div>

            <div className="hidden w-24 space-y-2 md:block">
              <div className="h-3 w-full rounded bg-slate-200" />
              <div className="h-2.5 w-2/3 rounded bg-slate-100" />
            </div>

            <div className="h-6 w-16 rounded-full bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
