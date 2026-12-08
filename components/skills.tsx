import { Code2, Globe, LayoutTemplate, Server } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const groups = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'PHP', 'Prisma', 'PostgreSQL'],
  },
  {
    title: 'WordPress',
    icon: LayoutTemplate,
    skills: ['Elementor', 'Full Site Editing', 'Custom child themes'],
  },
  {
    title: 'SEO',
    icon: Globe,
    skills: ['Local SEO', 'Schema markup'],
  },
]

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading id="skills-heading" eyebrow="Skills" title="What I work with" />
        </Reveal>
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map(({ title, icon: Icon, skills }, index) => (
            <li key={title}>
              <Reveal delay={index * 80} className="h-full">
                <article className="h-full rounded-xl border border-border bg-card p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold">{title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${title} skills`}>
                    {skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-border bg-background px-3 py-1 text-sm text-muted-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
