'use client'

import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

const projects = [
  {
    number: '01',
    title: 'AI Chatbot',
    description:
      'A conversational AI chatbot built with Python and FastAPI, integrating LLM APIs for context-aware dialogue. Features streaming responses, session management, and a React-based chat UI.',
    tags: ['Python', 'FastAPI', 'React', 'LLM', 'REST API'],
    category: 'AI / Full-Stack',
    // set `liveUrl` to your Vercel link when ready
   
  },
  {
    number: '02',
    title: 'Travelling Website',
    description:
      'Full-stack travel platform built on the MERN stack. Users can explore destinations, read reviews, and book trips. Includes authentication, search filters, and a responsive itinerary builder.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
    category: 'Full-Stack',
    liveUrl: 'https://travelling-website-xi.vercel.app',
  },
  {
    number: '03',
    title: 'Movie Streaming App',
    description:
      'A Netflix-inspired streaming application with dynamic content discovery, user watchlists, and video player integration. Consumes a movie database API and uses JWT-based auth.',
    tags: ['React.js', 'Node.js', 'firebase', 'JWT', 'REST API'],
    category: 'Full-Stack',
     liveUrl: 'https://react-opal-one.vercel.app',
  },
  {
    number: '04',
    title: '3D Rocket — IoT',
    description:
      'An IoT-driven 3D rocket simulation that visualises real-time telemetry data collected from hardware sensors. The 3D model updates dynamically based on sensor readings via WebSocket.',
    tags: ['IoT', 'Python', 'WebSocket', '3D Rendering', 'Hardware'],
    category: 'IoT / Embedded',
  },
  {
    number: '05',
    title: 'Plant Watering System',
    description:
      'Automated smart plant watering system using IoT sensors to monitor soil moisture levels. Triggers a pump when moisture drops below a threshold; includes a dashboard for monitoring plant health.',
    tags: ['IoT', 'Python', 'Sensors', 'Automation', 'Dashboard'],
    category: 'IoT / Automation',
    liveUrl: '',
  },
  {
    number: '06',
    title: 'AI Chatbot (Private Repo)',
    description:
      'A second AI chatbot project with private repository sources, focused on custom conversational flows and secure model integration. Designed for private deployment and advanced prompt handling.',
    tags: ['AI', 'Chatbot', 'Private', 'NLP', 'LLM'],
    category: 'AI / Private',
  },
  {
    number: '07',
    title: 'Email over LoRa',
    description:
      'Offline IoT messaging system that sends emergency alerts from field clients to headquarters over LoRa. Built for network-denied environments where a soldier or remote operator can send danger notifications without cellular connectivity.',
    tags: ['IoT', 'LoRa', 'Embedded', 'Offline', 'Emergency'],
    category: 'IoT / Embedded',
  },
  {
    number: '08',
    title: 'Hybrid ETL Pipeline',
    description:
      'A hybrid ETL pipeline that integrates data from multiple sources, including IoT devices and legacy systems, to provide a unified view for analytics and reporting.',
    tags: ['ETL', 'Data Integration', 'Python', 'SQL', 'Apache Airflow'],
    category: 'Data Engineering',
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      {/* Section label */}
      <div className="flex items-center gap-4 mb-12 animate-fade-in">
        <span className="font-mono text-xs text-primary tracking-widest uppercase">
          04. Projects
        </span>
        <Separator className="flex-1 bg-border" />
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10 text-balance animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
        Things I&apos;ve built
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, index) => (
          <article
            key={p.number}
            className="group bg-card border border-border rounded-lg p-6 flex flex-col gap-4 hover:border-primary/40 hover:-translate-y-1 transition-all duration-200 animate-fade-in-up"
            style={{
              animationDelay: `${200 + index * 100}ms`,
              animationFillMode: 'both',
            }}
          >
            {/* Number + category */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-primary font-semibold">
                {p.number}
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                {p.category}
              </span>
            </div>

            {/* Folder-like icon */}
            <div className="text-primary">
              <svg
                viewBox="0 0 24 24"
                className="size-8 fill-none stroke-current stroke-[1.5]"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v8.25A2.25 2.25 0 0 0 4.5 16.5h15a2.25 2.25 0 0 0 2.25-2.25V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"
                />
              </svg>
            </div>

            {/* Title */}
            <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
              {p.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {p.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {p.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="text-[11px] font-mono border-border text-muted-foreground px-2 py-0"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Live demo button (always visible; shows active link when ready) */}
            <div className="pt-3">
              {p.liveUrl ? (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex rounded-md border border-border bg-background/80 px-3 py-1.5 text-sm font-semibold text-muted-foreground">
                  Live Demo coming soon
                </span>
              )}
            </div>
          </article>
        ))}

        {/* GitHub CTA card */}
        <div className="border border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center gap-3 text-center animate-fade-in-up" style={{ animationDelay: `${200 + projects.length * 100}ms`, animationFillMode: 'both' }}>
          <svg
            viewBox="0 0 24 24"
            className="size-8 fill-current text-muted-foreground"
            aria-hidden="true"
          >
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
          <p className="text-sm text-muted-foreground">
            More projects on GitHub
          </p>
          <a
            href="https://github.com/sumanth94932"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary font-mono hover:underline underline-offset-4"
          >
            github.com/sumanth94932 →
          </a>
        </div>
      </div>
    </section>
  )
}
