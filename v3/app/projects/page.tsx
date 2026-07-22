import Projects from "@/components/projects"
import Footer from "@/components/footer"
import PageShell from "@/components/page-shell"

export default function ProjectsPage() {
  return (
    <PageShell>
      <div className="bg-gradient-to-br from-slate-900 via-amber-900 to-purple-900 md:bg-none pt-24">
        <Projects />
      </div>
      <Footer />
    </PageShell>
  )
}
