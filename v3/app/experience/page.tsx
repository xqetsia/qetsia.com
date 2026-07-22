import Experience from "@/components/experience"
import Footer from "@/components/footer"

export default function ExperiencePage() {
  return (
    <main className="min-h-screen md:bg-fixed md:bg-cover md:bg-center md:bg-[url('/images/home-background.jpg')]">
      <div className="md:bg-black/50 min-h-screen">
        <div className="bg-gradient-to-br from-slate-900 via-amber-900 to-purple-900 md:bg-none pt-24">
          <Experience />
        </div>
        <Footer />
      </div>
    </main>
  )
}
