import About from "@/components/about"
import Footer from "@/components/footer"
import PageShell from "@/components/page-shell"

export default function AboutPage() {
  return (
    <PageShell>
      <div className="bg-gradient-to-br from-slate-900 via-amber-900 to-purple-900 md:bg-none pt-24">
        <About />
      </div>
      <Footer />
    </PageShell>
  )
}
