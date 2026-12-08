import Link from "next/link"
import type { Metadata } from "next"
import { getAllPosts, formatDate } from "@/lib/posts"

export const metadata: Metadata = { title: "writing" }

export default function WritingPage() {
  const posts = getAllPosts()

  return (
    <div className="mx-auto max-w-xl pt-6">
      <h1 className="font-serif text-3xl">Writing</h1>
      <p className="mt-2 text-sm text-muted">Essays, papers, and notes.</p>

      {posts.length === 0 ? (
        <p className="mt-12 text-sm text-muted">Nothing here yet.</p>
      ) : (
        <ul className="mt-10 border-t border-line">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-line py-6">
              <Link
                href={post.url ?? `/writing/${post.slug}`}
                {...(post.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block"
              >
                <span className="text-[11px] uppercase tracking-wider text-muted">{formatDate(post.date)}</span>
                <h2 className="mt-1 font-serif text-xl leading-snug transition-colors group-hover:underline group-hover:underline-offset-4 dark:group-hover:text-accent">
                  {post.title}
                  {post.url && <span className="ml-1 text-base text-muted">↗</span>}
                </h2>
                {post.summary && <p className="mt-1 text-sm text-muted">{post.summary}</p>}
                {post.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <span key={t} className="rounded-md bg-chip px-2 py-0.5 text-[11px] text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
