import { Navbar } from '@/components/portfolio/navbar'
import { Projects } from '@/components/portfolio/projects'
import { Footer } from '@/components/portfolio/footer'

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Projects />
      <Footer />
    </main>
  )
}
