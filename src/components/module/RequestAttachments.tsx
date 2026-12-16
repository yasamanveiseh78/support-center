
import type { Attachment } from "@/types/support";
import { LuPaperclip, LuFile, LuDownload } from "react-icons/lu";

interface RequestAttachmentsProps {
  attachments: Attachment[];
}

export default function RequestAttachments({
  attachments,
}: RequestAttachmentsProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center gap-2">
        <LuPaperclip size={19} className="text-blue-600" />
        <h2 className="font-semibold text-slate-800">
          Attachments ({attachments.length})
        </h2>
      </div>

      {attachments.length === 0 ? (
        <p className="py-5 text-center text-sm text-slate-400">
          No attachments available.
        </p>
      ) : (
        <div className="space-y-3">
          {attachments.map((attachment) => (
            <div
              key={attachment.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 p-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <LuFile size={20} className="shrink-0 text-slate-400" />

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-700">
                    {attachment.fileName}
                  </p>
                  <p className="text-xs text-slate-400">
                    {(attachment.sizeBytes / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>

              {attachment.downloadUrl && (
                <a
                  href={attachment.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  aria-label={`Download ${attachment.fileName}`}
                  className="shrink-0 rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                >
                  <LuDownload size={18} />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
