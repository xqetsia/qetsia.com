import fs from "fs"
import path from "path"
import matter from "gray-matter"

// Each post is one .mdx file in content/writing/. The file name is the URL slug.
const POSTS_DIR = path.join(process.cwd(), "content", "writing")

export type PostMeta = {
  slug: string
  title: string
  date: string // YYYY-MM-DD
  summary?: string
  tags: string[]
  pdf?: string // path under /public, e.g. /writing/paper.pdf
  note?: string // short italic note shown above the post
  url?: string // published elsewhere: the list links straight here
}

export type Post = PostMeta & { content: string }

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8")
  const { data, content } = matter(raw)
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: data.title ?? "Untitled",
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    summary: data.summary,
    tags: data.tags ?? [],
    pdf: data.pdf,
    note: data.note,
    url: data.url,
    content,
  }
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const { content, ...meta } = readPost(f)
      return meta
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string): Post | null {
  for (const ext of [".mdx", ".md"]) {
    if (fs.existsSync(path.join(POSTS_DIR, slug + ext))) return readPost(slug + ext)
  }
  return null
}

export function formatDate(date: string) {
  const d = new Date(date + "T00:00:00")
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}
