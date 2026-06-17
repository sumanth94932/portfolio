import { Navbar } from '@/components/portfolio/navbar'
import { Footer } from '@/components/portfolio/footer'
import { Separator } from '@/components/ui/separator'

const resumeSections = [
  {
    title: 'Education',
    items: [
      {
        label: 'B.Tech in Computer Science',
        subtext: 'Mother Theresa Institute of Engineering and Technology • 2023 - 2027',
        description: 'Focused on software engineering, data science, and web development.',
      },
      {
        label: 'Senior Secondary School',
        subtext: 'Government High School • 2021 - 2023',
        description: 'Major subjects: Physics, Chemistry, Mathematics, and Computer Science.',
      },
    ],
  },
  {
    title: 'Work Experience',
    items: [
      {
        label: 'Full-stack developer Intern(R&D)',
        subtext: 'IIT Kharagpur Winter intership.2025-2026',
        description: 'Built a task automation dashboard using React, TypeScript, and REST APIs.',
      },
      {
        label: 'full-stack developer Intern',
        subtext: 'Gen Process • 2025 ',
        description: 'Developed ML pipelines for data preprocessing and model evaluation.',
      },
    ],
  },
  {
    title: 'Skills',
    items: [
      {
        label: 'Languages',
        subtext: 'Java, Python, JavaScript, C',
      },
      {
        label: 'Frameworks',
        subtext: 'React, Next.js, Node.js, FastAPI, Spring, Django,Express.js',
      },
      {
        label: 'Tools',
        subtext: 'Git, Docker, MongoDB, MySQL, VS Code, REST APIs,github,firebase,JWT,Tailwind CSS,Linux,postgresql,sqlite',
      },
    ],
  },
  {
    title: 'Certifications',
    items: [
      {
        label: 'AWS Certified Cloud Practitioner',
        subtext: '2024',
      },
      {
        label: 'Coursera: Machine Learning',
        subtext: '2023',
      },
      {
        label: 'Coursera: full-stack web development ',
        subtext: '2025',
      },
       {
        label: 'Coursera: Cybersecurity Global Virtual Internship',
        subtext: '2024',
      },
      {
        label: 'Coursera: iot(internet of things) NPTEL',
        subtext: '2025',
      },
       {
        label: 'Coursera: introduction to Strategy Consulting job Simulation',
        subtext: '2024',
      },
      {
        label: 'Coursera:AI&ML ',
        subtext: '2025',
      },
       {
        label: 'Coursera: Data Analytics and Visualization job Simulation',
        subtext: '2024',
      },
      {
        label: 'Coursera:Android Development',
        subtext: '2025',
      },
      {
        label: 'Coursera: Software Engineering job Simulation',
        subtext: '2024',
      },
     
    ],
  },
]

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="flex flex-col gap-4 mb-12">
          <span className="font-mono text-xs text-primary tracking-widest uppercase">
            Resume
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Resume & Professional Summary
          </h1>
          <p className="max-w-3xl text-muted-foreground leading-relaxed">
            A concise, modern resume page showcasing education, experience, technical skills, and certifications.
          </p>
        </div>

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Resume Actions</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
              Access your resume directly from the public folder. You can view it in-browser or download the PDF.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/full-stack%20%20resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:shadow-xl hover:bg-primary/90"
            >
              View Resume
            </a>
            <a
              href="/full-stack%20%20resume.pdf"
              download
              className="inline-flex items-center justify-center rounded-full border border-primary/40 bg-background/90 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary/5"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="space-y-10">
          {resumeSections.map((section) => (
            <div key={section.title} className="bg-card/70 border border-border/70 rounded-3xl p-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-foreground">{section.title}</h2>
                  <Separator className="mt-4 bg-border/40" />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {section.items.map((item) => (
                  <div key={item.label} className="rounded-3xl border border-border/50 bg-background/80 p-5 transition hover:border-primary/50 hover:shadow-lg">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-semibold text-foreground">{item.label}</h3>
                      <span className="text-xs text-primary/70 font-mono">{item.subtext}</span>
                    </div>
                    {item.description && (
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
