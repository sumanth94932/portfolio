import { Navbar } from '@/components/portfolio/navbar'
import { Contact } from '@/components/portfolio/contact'
import { Footer } from '@/components/portfolio/footer'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Contact />
      <Footer />
    </main>
  )
}
