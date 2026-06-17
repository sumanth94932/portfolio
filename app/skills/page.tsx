import { Navbar } from '@/components/portfolio/navbar'
import { Skills } from '@/components/portfolio/skills'
import { Footer } from '@/components/portfolio/footer'

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Skills />
      <Footer />
    </main>
  )
}
