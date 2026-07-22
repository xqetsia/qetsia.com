import Hero from "@/components/hero"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main id="top" className="min-h-screen md:bg-fixed md:bg-cover md:bg-center md:bg-[url('/images/home-background.jpg')]">
      <div className="md:bg-black/50 min-h-screen">
        <Hero />
        <Footer />
      </div>
    </main>
  )
}
