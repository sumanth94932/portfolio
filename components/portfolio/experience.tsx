'use client'

import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

const experiences = [
  {
    org: 'IIT Kharagpur',
    role: 'Backend & AI Intern',
    period: '2024',
    type: 'Research Internship',
    description:
      'Developed backend services and AI-powered tools as part of a research initiative. Built REST APIs with FastAPI and Django, managed SQLite databases, and contributed to desktop application development using Tauri.',
    highlights: [
      'Designed and implemented Python-based ML inference pipelines',
      'Built scalable REST APIs with FastAPI and Django',
      'Integrated AI models into production-grade desktop apps via Tauri',
      'Optimised database queries and schema design in SQLite',
    ],
    tags: ['Python', 'Django', 'FastAPI', 'SQLite', 'Tauri'],
    accent: 'border-l-primary',
  },
  {
    org: 'Gen Process',
    role: 'Full-Stack Developer Intern',
    period: '2024',
    type: 'Industry Internship',
    description:
      'Worked as a full-stack engineer on the MERN stack, delivering end-to-end features from database design to user interface. Collaborated with a cross-functional team in an agile environment.',
    highlights: [
      'Built and maintained React.js frontend components and pages',
      'Developed Node.js/Express REST APIs consumed by the React client',
      'Designed MongoDB schemas for scalable data storage',
      'Implemented authentication flows and protected routes',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript'],
    accent: 'border-l-cyan',
  },
  {
    org: 'Eduskills',
    role: 'Data Engineering Intern',
    period: '2023',
    type: 'Virtual Internship',
    description:
      'Gained hands-on experience in data engineering with a focus on pipeline design and data transformation. Worked with structured and semi-structured datasets using Python and SQL.',
    highlights: [
      'Built ETL pipelines for structured and semi-structured data',
      'Wrote optimised SQL queries for large-scale data aggregation',
      'Used Python (Pandas, NumPy) for data wrangling and transformation',
      'Documented pipeline workflows and data dictionaries',
    ],
    tags: ['Python', 'SQL', 'ETL Pipelines', 'Pandas', 'NumPy'],
    accent: 'border-l-muted-foreground',
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      {/* Section label */}
      <div className="flex items-center gap-4 mb-12">
        <span className="font-mono text-xs text-primary tracking-widest uppercase">
          02. Experience
        </span>
        <Separator className="flex-1 bg-border" />
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10 text-balance">
        Where I&apos;ve worked
      </h2>

      {/* Timeline */}
      <div className="relative flex flex-col gap-0">
        {/* Vertical line */}
        <div className="absolute left-[5px] top-0 bottom-0 w-px bg-border hidden md:block" />

        {experiences.map((exp, i) => (
          <div key={i} className="relative flex gap-8 pb-10 last:pb-0">
            {/* Dot */}
            <div className="hidden md:flex flex-col items-center">
              <div className="size-3 rounded-full border-2 border-primary bg-background mt-1.5 shrink-0 z-10" />
            </div>

            {/* Card */}
            <div
              className={`flex-1 bg-card border border-border rounded-lg p-6 border-l-2 ${exp.accent} hover:border-border/60 transition-all duration-200 hover:-translate-y-0.5`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {exp.role}
                  </h3>
                  <p className="text-primary font-mono text-sm font-medium">
                    {exp.org}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge
                    variant="secondary"
                    className="font-mono text-xs bg-secondary text-secondary-foreground"
                  >
                    {exp.period}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {exp.type}
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {exp.description}
              </p>

              <ul className="flex flex-col gap-1.5 mb-4">
                {exp.highlights.map((h, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-primary mt-0.5 shrink-0">▹</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-xs font-mono border-border text-muted-foreground"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
