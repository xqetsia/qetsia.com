import { MapPin } from "lucide-react"
import { recentlyAt } from "@/lib/data"

export default function RecentlyAtCard() {
  const e = recentlyAt
  return (
    <a
      href={e.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-xl border border-line p-4 transition-colors hover:border-muted/60 dark:hover:border-accent/50"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-chip">
        {e.image ? (
          <img src={e.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <MapPin size={20} strokeWidth={1.75} className="text-muted dark:text-accent" />
        )}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wider text-muted">Recently at</p>
        <p className="text-sm font-medium leading-snug group-hover:text-accent">{e.name} ↗</p>
        <p className="truncate text-xs text-muted">
          {e.location} · {e.date}
        </p>
      </div>
    </a>
  )
}
