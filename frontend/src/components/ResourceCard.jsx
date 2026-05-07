import { Download, ExternalLink, FileArchive, FileText, FileType2, Presentation, Trash2, UserRound } from "lucide-react";

const iconForType = (type = "") => {
  const lower = type.toLowerCase();
  if (lower.includes("pdf")) return { Icon: FileText, label: "PDF", tone: "bg-red-500" };
  if (lower.includes("word")) return { Icon: FileType2, label: "DOCX", tone: "bg-blue-500" };
  if (lower.includes("power") || lower.includes("presentation")) return { Icon: Presentation, label: "PPT", tone: "bg-orange-500" };
  if (lower.includes("zip")) return { Icon: FileArchive, label: "ZIP", tone: "bg-violet-500" };
  return { Icon: FileText, label: "FILE", tone: "bg-emerald-500" };
};

const ResourceCard = ({
  item,
  onDownload,
  onOpen,
  onDelete,
  canDelete = false,
  actionLabel = "Download",
}) => {
  const { Icon, label, tone } = iconForType(item.fileType);

  return (
    <article className="glass-card rounded-2xl p-5 transition hover:-translate-y-1 hover:border-brand-500/30">
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${tone} text-white shadow-lg`}>
        <Icon size={24} />
      </div>
      <h3 className="mt-5 min-h-[56px] text-lg font-bold leading-snug text-slate-950 dark:text-white">
        {item.title}
      </h3>
      <p className="mt-3 line-clamp-2 min-h-[40px] text-sm text-slate-600 dark:text-slate-400">
        {item.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-600 dark:bg-blue-500/10 dark:text-blue-200">
          {item.department}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
          {label}
        </span>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
        <span className="flex items-center gap-2">
          <UserRound size={16} />
          {item.uploadedBy?.name || "CampusHub"}
        </span>
        <span>{item.downloads || 0} downloads</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {(onDownload || onOpen) && (
          <button
            type="button"
            onClick={() => (onOpen ? onOpen(item) : onDownload(item))}
            className="secondary-btn w-full"
          >
            {onOpen ? <ExternalLink size={17} /> : <Download size={17} />}
            {actionLabel}
          </button>
        )}
        {canDelete && (
          <button
            type="button"
            onClick={() => onDelete(item)}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-600 transition hover:border-rose-400 hover:bg-rose-100 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-200 dark:hover:bg-rose-500/20"
          >
            <Trash2 size={17} />
            Delete
          </button>
        )}
      </div>
    </article>
  );
};

export default ResourceCard;
