'use client'

import { Separator } from '@/components/ui/separator'

const highlights = [
  { label: 'Background', value: 'AI & Data Science' },
  { label: 'Focus', value: 'Full-Stack + AI Systems' },
  { label: 'Passion', value: 'Scalable Software' },
]

export function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      {/* Section label */}
      <div className="flex items-center gap-4 mb-12">
        <span className="font-mono text-xs text-primary tracking-widest uppercase">
          01. About
        </span>
        <Separator className="flex-1 bg-border" />
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Text */}
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
            Building where AI meets Interface
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            I&apos;m a Full-Stack Developer with a foundation in{' '}
            <span className="text-foreground font-medium">
              Artificial Intelligence &amp; Data Science
            </span>
            . My edge lies in connecting the dots between complex AI/ML backend
            logic and clean, user-facing frontends.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Whether it&apos;s architecting a FastAPI inference service, designing
            an ETL pipeline, or shipping a polished React app — I approach every
            layer of the stack with the same attention to performance,
            maintainability, and developer experience.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            My goal is to build{' '}
            <span className="text-foreground font-medium">
              scalable software that matters
            </span>{' '}
            — systems that are thoughtfully designed from the database schema all
            the way to the pixel.
          </p>
        </div>

        {/* Stats / highlights */}
        <div className="flex flex-col gap-0 border border-border rounded-lg overflow-hidden">
          {highlights.map((item, i) => (
            <div
              key={item.label}
              className={`px-6 py-5 flex items-center justify-between ${i !== highlights.length - 1 ? 'border-b border-border' : ''}`}
            >
              <span className="text-sm text-muted-foreground font-mono">
                {item.label}
              </span>
              <span className="text-sm text-foreground font-semibold">
                {item.value}
              </span>
            </div>
          ))}
          {/* Location / Contact row */}
          <div className="border-t border-border px-6 py-5 flex items-center justify-between">
            <span className="text-sm text-muted-foreground font-mono">
              Email
            </span>
            <a
              href="mailto:sumanthreddyr126@gmail.com"
              className="text-sm text-primary hover:underline underline-offset-4"
            >
              sumanthreddyr126@gmail.com
            </a>
          </div>
          <div className="border-t border-border px-6 py-5 flex items-center justify-between">
            <span className="text-sm text-muted-foreground font-mono">
              Phone
            </span>
            <a
              href="tel:+916281150129"
              className="text-sm text-foreground hover:text-primary transition-colors"
            >
              +91 6281150129
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
