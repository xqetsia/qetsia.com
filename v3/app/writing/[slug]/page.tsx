import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import type { Metadata } from "next"
import { MDXRemote } from "next-mdx-remote/rsc"
import { getAllPosts, getPost, formatDate } from "@/lib/posts"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getAllPosts()
    .filter((p) => !p.url)
    .map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  return post ? { title: post.title, description: post.summary } : {}
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  if (post.url) redirect(post.url)

  return (
    <article className="mx-auto max-w-xl pt-6">
      <Link href="/writing" className="text-sm text-muted hover:text-accent">
        ← writing
      </Link>

      <span className="mt-8 block text-[11px] uppercase tracking-wider text-muted">{formatDate(post.date)}</span>
      <h1 className="mt-2 font-serif text-3xl leading-tight">{post.title}</h1>
      {post.summary && <p className="mt-3 text-sm text-muted">{post.summary}</p>}
      {post.note && <p className="mt-4 text-sm italic text-muted">{post.note}</p>}

      <div className="post-body mt-8 text-[15px]">
        <MDXRemote source={post.content} />
      </div>

      {post.pdf && (
        <p className="mt-12 border-t border-line pt-6 text-[15px]">
          <a
            href={post.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4 hover:text-muted dark:text-accent dark:hover:text-accent/80"
          >
            Read the full paper here ↗
          </a>
        </p>
      )}
    </article>
  )
}
