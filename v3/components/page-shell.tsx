// Centralized page background. Every page (Home, About, Experience,
// Projects) should wrap its content in <PageShell> instead of repeating
// the background classes itself.
//
// Usage:
//   <PageShell>...</PageShell>                         -> shared photo background (default)
//   <PageShell background="bg-black">...</PageShell>    -> solid color, or any Tailwind bg-* class(es)
//   <PageShell background="bg-[#1a1a2e]">...</PageShell> -> arbitrary custom color

const IMAGE_BACKGROUND = "md:bg-fixed md:bg-cover md:bg-center md:bg-[url('/images/home-background.jpg')]"

type PageShellProps = {
  children: React.ReactNode
  /** "image" (default) uses the shared site photo background. Pass any Tailwind bg-* class(es) instead for a solid/custom background. */
  background?: "image" | (string & {})
}

export default function PageShell({ children, background = "image" }: PageShellProps) {
  const isImage = background === "image"
  const bgClass = isImage ? IMAGE_BACKGROUND : background
  const overlayClass = isImage ? "md:bg-black/50 min-h-screen" : "min-h-screen"

  return (
    <main className={`min-h-screen ${bgClass}`}>
      <div className={overlayClass}>{children}</div>
    </main>
  )
}
