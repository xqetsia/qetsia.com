import { site, experiences, projects } from "@/lib/data"
import NowPlayingCard from "@/components/now-playing-card"
import LeetCodeCard from "@/components/leetcode-card"
import RecentlyAtCard from "@/components/recently-at-card"
import CopyEmail from "@/components/copy-email"

export const revalidate = 21600 // LeetCode stats refresh every 6 hours

export default function Home() {
  return (
    <div className="pt-6">
      <div className="grid gap-10 md:grid-cols-[1fr_280px] md:items-start md:gap-12">
        <section>
          <h1 className="text-[32px] font-normal leading-tight tracking-tight">
            Hi, I&apos;m Qetsia <span className="whitespace-nowrap">(kets-ee-yuh) 🇨🇩</span>
          </h1>
          <p className="mt-2 text-sm text-muted">{site.tagline}</p>
          <p className="mt-6 whitespace-pre-line text-[15px] leading-relaxed">{site.intro}</p>
          <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed">{site.current}</p>
          <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed">{site.outside}</p>
          <p className="mt-4 text-[15px]">
            <a
              href={site.links.cal}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-4 hover:text-accent dark:text-accent dark:hover:text-accent/80"
            >
              Book a chat
            </a>
            <span className="mx-2 text-muted">·</span>
            <CopyEmail
              email={site.links.email}
              className="font-medium underline underline-offset-4 hover:text-accent dark:text-accent dark:hover:text-accent/80"
            />
          </p>
        </section>

        <aside className="flex flex-col gap-3">
          <NowPlayingCard />
          <RecentlyAtCard />
          {/* LeetCode card hidden for now. Uncomment to bring it back.
          <LeetCodeCard />
          */}
        </aside>
      </div>

      <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-12">
        <section>
          <h2 className="mb-6 text-lg font-semibold">Experience</h2>
          <ul className="space-y-8">
            {experiences.map((exp) => (
              <li key={exp.company + exp.position}>
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    {exp.logoUrl ? (
                      <img src={exp.logoUrl} alt="" className="h-5 w-5 shrink-0 rounded-[4px] object-cover" />
                    ) : (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-chip text-[10px] font-medium text-muted">
                        {exp.company[0]}
                      </span>
                    )}
                    <span className="text-[15px] font-medium">{exp.position}</span>
                  </div>
                  <span className="shrink-0 text-xs text-muted">{exp.period}</span>
                </div>
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block pl-[30px] text-sm text-muted hover:text-accent"
                >
                  {exp.company}
                </a>
                {exp.description && (
                  <p className="mt-2 pl-[30px] text-sm leading-relaxed text-muted">{exp.description}</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-6 text-lg font-semibold">Projects</h2>
          <ul className="space-y-8">
            {projects.map((p) => (
              <li key={p.title}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[15px] font-medium">{p.title}</span>
                  <span className="flex shrink-0 gap-2 text-xs text-muted">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                        github
                      </a>
                    )}
                    {p.github && p.demo && <span aria-hidden>·</span>}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                        demo
                      </a>
                    )}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="rounded-md bg-chip px-2 py-0.5 text-[11px] text-muted">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-sm leading-relaxed">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
