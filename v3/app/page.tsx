import Hero from "@/components/hero"
import Footer from "@/components/footer"
import PageShell from "@/components/page-shell"

export default function Home() {
  return (
    <PageShell>
      <div id="top">
        <Hero />
      </div>
      <Footer />
    </PageShell>
  )
}
