'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function Hero() {
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState(
    'Ask me about my experience and I will respond like a professional software engineer.'
  )
  const [aiOpen, setAiOpen] = useState(false)

  const handleAsk = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!question.trim()) return
    const q = question.toLowerCase()
    let ans = ''

    if (q.includes('experience') || q.includes('background') || q.includes('career')) {
      ans =
        'I am a Full-Stack Engineer with experience building scalable backend architectures using Spring and Java, designing AI-driven systems with Python (Django, FastAPI), and shipping polished MERN frontend applications. I have worked on AI infrastructure during a research internship at IIT Kharagpur and built production web applications at Gen Process and Eduskills.'
    } else if (q.includes('projects') || q.includes('project')) {
      ans =
        'My projects follow a Problem → Solution → Impact pattern. For example, an AI chatbot project used FastAPI for backend inference, SQLite for lightweight storage, and Tauri for a fast native-like UI; the result was a decoupled, production-ready interface that scales.'
    } else if (q.includes('skills') || q.includes('tools') || q.includes('tech')) {
      ans =
        'Core skills: Java, Spring Framework, Python (Django, FastAPI), Node/React (MERN), MySQL, ETL/data pipelines, and deployment best practices for production systems.'
    } else if (q.includes('education') || q.includes('iit') || q.includes('kharagpur')) {
      ans =
        'I completed a research internship at IIT Kharagpur focused on scalable backend architectures for AI chatbots and system-level integrations.'
    } else {
      ans =
        'This is my information. Please proceed. I am a Full-Stack Engineer and AI & Data Science specialist focused on building scalable, production-ready systems that couple robust backend architecture with polished frontend experiences.'
    }

    setResponse(ans)
    setQuestion('')
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen px-6 pt-20 max-w-5xl mx-auto"
    >
      {/* Collapsible fixed assistant at bottom-right */}
      <div className="fixed right-4 bottom-6 z-50 flex flex-col items-end">
        {!aiOpen ? (
          <button
            aria-label="Open assistant"
            onClick={() => setAiOpen(true)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/70 to-secondary/40 text-primary-foreground shadow-2xl ring-1 ring-border"
          >
            RS
          </button>
        ) : (
          <div className="w-72 rounded-3xl border border-border bg-gradient-to-br from-primary/20 to-secondary/10 p-4 shadow-2xl backdrop-blur-sm text-foreground">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary font-semibold">
                AI
              </div>
              <div className="space-y-0.5">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Sr Assistant</p>
                <p className="text-xs text-muted-foreground">Assistant</p>
              </div>
              <button
                aria-label="Close assistant"
                onClick={() => setAiOpen(false)}
                className="ml-auto rounded-md p-1 text-muted-foreground hover:bg-background/60"
              >
                ✕
              </button>
            </div>

            <p className="mt-3 text-sm text-foreground leading-6">
              Ask about me and this assistant responds with my professional software engineering profile.
            </p>

            <form onSubmit={handleAsk} className="mt-3 space-y-3">
              <input
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask about my experience..."
                className="w-full rounded-2xl border border-border bg-background/90 px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
              />
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
                >
                  Ask AI
                </button>
                <button
                  type="button"
                  onClick={() => setResponse('Ask me about my experience and I will respond like a professional software engineer.')}
                  className="rounded-2xl border border-border px-3 py-2 text-sm text-muted-foreground"
                >
                  Reset
                </button>
              </div>
            </form>

            <div className="mt-3 max-h-32 overflow-auto rounded-2xl border border-border bg-background/90 p-3 text-sm text-muted-foreground">
              {response}
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.55fr_1fr] items-center">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex size-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
              Available for opportunities
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            R Sumanth
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-mono text-primary font-medium">
            Full-Stack Engineer <span className="text-muted-foreground">&amp;</span>{' '}
            AI & Data Science Specialist
          </p>

          <p className="mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed">
            I build robust, scalable software that merges enterprise-grade backend
            reliability with intuitive, high-performance frontend interfaces.
            From architecting AI-driven systems at IIT Kharagpur to engineering
            production-ready MERN applications at Gen Process, I deliver end-to-end
            engineering solutions that solve complex product and data challenges.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <Button asChild size="lg" className="font-mono text-sm">
              <a href="#projects">View Projects</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="font-mono text-sm border-border text-foreground hover:bg-secondary"
            >
              <a href="#contact">Contact Me</a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-6 mt-10">
            <a
              href="https://github.com/sumanth94932"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4 fill-current"
                aria-hidden="true"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/r-sumanth-5111a73a5"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4 fill-current"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>

          <div className="mt-16 flex flex-col items-start gap-1">
            <span className="font-mono text-xs text-muted-foreground/50 tracking-widest uppercase">
              Scroll
            </span>
            <div className="w-px h-12 bg-border" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm rounded-[2rem] border border-border bg-card/90 p-6 shadow-2xl backdrop-blur-xl overflow-hidden flex items-center justify-center">
          <div className="w-[180px] h-[230px] sm:w-[220px] sm:h-[280px] rounded-lg overflow-hidden border border-border bg-background/5 shadow-inner">
            <Image
              src="/profile.jpeg"
              alt="Profile picture of R Sumanth"
              fill
              style={{ objectPosition: 'center 15%' }}
              className="object-cover"
            />
          </div>
          <div className="mt-5 rounded-3xl bg-background/90 p-5 text-sm leading-6">
            <p className="font-semibold text-foreground">R Sumanth</p>
            <p className="text-muted-foreground mt-1">
              Software Engineer focused on scalable backend systems, AI-driven
              architectures, and polished user experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
