import { Briefcase, GraduationCap, Users } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const facts = [
  { icon: Users, label: '15 years client-facing experience' },
  { icon: Briefcase, label: 'Co-owner, Web.dznr' },
  { icon: GraduationCap, label: "Bachelor's student, SPC" },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading id="about-heading" eyebrow="About" title="A little more about me" />
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-8 flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            <p>
              I co-own <span className="text-foreground">Web.dznr</span>, a web
              design, development and SEO agency, where I handle most of the
              hands-on design and build work.
            </p>
            <p>
              I spent about 15 years in customer-facing and operations roles
              before moving into web development, so I know how to listen to
              clients and turn what they need into a site that works.
            </p>
            <p>
              {"I'm"} currently working on my {"bachelor's"} at St. Petersburg
              College after starting in the Web Development A.S. program.
            </p>
            <p>
              Outside of work, {"I'm"} a dad of two and engaged, and my family is
              my biggest motivation.
            </p>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <ul className="mt-10 flex flex-wrap gap-3">
            {facts.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground"
              >
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
