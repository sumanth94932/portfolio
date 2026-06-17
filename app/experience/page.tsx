import { Navbar } from '@/components/portfolio/navbar'
import { Experience } from '@/components/portfolio/experience'
import { Footer } from '@/components/portfolio/footer'

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Experience />
      <Footer />
    </main>
  )
}
