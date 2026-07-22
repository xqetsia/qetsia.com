import Experience from "@/components/experience"
import Footer from "@/components/footer"
import PageShell from "@/components/page-shell"

export default function ExperiencePage() {
  return (
    <PageShell>
      <div className="bg-gradient-to-br from-slate-900 via-amber-900 to-purple-900 md:bg-none pt-24">
        <Experience />
      </div>
      <Footer />
    </PageShell>
  )
}
