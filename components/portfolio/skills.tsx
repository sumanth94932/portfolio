'use client'

import { Separator } from '@/components/ui/separator'

const skillGroups = [
  {
    category: 'Languages',
    icon: '{ }',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'C', level: 75 },
    ],
  },
  {
    category: 'Frontend',
    icon: '◫',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Next.js', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML / CSS', level: 93 },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 87 },
      { name: 'Spring Framework', level: 82 },
      { name: 'FastAPI', level: 85 },
      { name: 'Django', level: 84 },
    ],
  },
  {
    category: 'Databases & Tools',
    icon: '⬡',
    skills: [
      { name: 'MySQL', level: 86 },
      { name: 'MongoDB', level: 84 },
      { name: 'SQLite', level: 80 },
      { name: 'Git', level: 91 },
      { name: 'REST APIs', level: 89 },
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-16 animate-fade-in">
        <span className="font-mono text-sm text-primary tracking-wider">
          03. Technical Toolkit
        </span>
        <Separator className="flex-1 bg-border/50" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillGroups.map((group, index) => (
          <div
            key={group.category}
            className="group bg-card/50 border border-border/50 rounded-2xl p-6 flex flex-col gap-4 
            hover:border-primary/50 hover:bg-card hover:shadow-lg hover:-translate-y-1 
            transition-all duration-300 ease-in-out animate-fade-in-up"
            style={{
              animationDelay: `${index * 100}ms`,
              animationFillMode: 'both',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-lg text-primary">{group.icon}</span>
              <h3 className="text-base font-bold text-foreground">{group.category}</h3>
            </div>

            <div className="w-full h-px bg-border/50" />

            <ul className="flex flex-col gap-4">
              {group.skills.map((skill, skillIndex) => (
                <li key={skill.name} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-xs text-primary/70 font-mono">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-border/50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                      style={{
                        width: `${skill.level}%`,
                        animation: `growBar 0.8s ease-out ${skillIndex * 50}ms both`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-card/30 border border-border/50 rounded-2xl animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
        <p className="font-mono text-xs text-primary/70 uppercase tracking-[0.2em] mb-6 text-center">
          Also familiar with
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            'Tauri', 'MySQL Workbench', 'Pandas', 'NumPy', 'IoT', 
            'ETL Pipelines', 'Data Structures', 'OOP', 'Agile / Scrum',
          ].map((t, idx) => (
            <span
              key={t}
              className="px-4 py-1.5 rounded-full border border-border/60 bg-background/50 
              text-xs text-muted-foreground font-mono hover:border-primary/50 hover:text-foreground 
              hover:bg-primary/5 cursor-default transition-all duration-200 animate-fade-in-up"
              style={{
                animationDelay: `${400 + idx * 50}ms`,
                animationFillMode: 'both',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}