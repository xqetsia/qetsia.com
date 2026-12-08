import { getLeetCodeStats, LEETCODE_URL } from "@/lib/leetcode"

const LEVELS = [
  { key: "easy", label: "Easy", color: "#4db6ac" },
  { key: "medium", label: "Medium", color: "#f5b83d" },
  { key: "hard", label: "Hard", color: "#e5484d" },
] as const

export default async function LeetCodeCard() {
  const stats = await getLeetCodeStats()

  return (
    <a
      href={LEETCODE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-line p-4 transition-colors hover:border-muted/60 dark:hover:border-accent/50"
    >
      <p className="text-xs text-muted group-hover:text-accent">LeetCode ↗</p>

      {stats ? (
        <>
          <p className="mt-1">
            <span className="text-3xl font-semibold tracking-tight">{stats.total}</span>
            <span className="ml-1.5 text-xs text-muted">solved</span>
          </p>
          <div className="mt-3 flex h-1.5 gap-[2px] overflow-hidden rounded-full">
            {LEVELS.map((l) => (
              <span key={l.key} style={{ flexGrow: stats[l.key] || 0.001, background: l.color }} />
            ))}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted">
            {LEVELS.map((l) => (
              <span key={l.key} className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-[2px]" style={{ background: l.color }} />
                {l.label} <span className="text-fg">{stats[l.key]}</span>
              </span>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-1 text-sm">View my profile</p>
      )}
    </a>
  )
}
