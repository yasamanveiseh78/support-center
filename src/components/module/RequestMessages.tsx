
import type { SupportMessage } from "@/types/support";
import { LuMessageCircle } from "react-icons/lu";

interface RequestMessagesProps {
  messages: SupportMessage[];
}

export default function RequestMessages({ messages }: RequestMessagesProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center gap-2">
        <LuMessageCircle size={19} className="text-blue-600" />
        <h2 className="font-semibold text-slate-800">
          Messages ({messages.length})
        </h2>
      </div>

      {messages.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-400">
          No messages available.
        </p>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <article
              key={message.id}
              className="rounded-lg border border-slate-100 bg-slate-50 p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {message.senderName}
                  </p>
                  <p className="text-xs text-slate-400">
                    {message.senderType}
                  </p>
                </div>

                <time className="text-xs text-slate-400">
                  {new Date(message.createdAt).toLocaleString()}
                </time>
              </div>

              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                {message.body}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
