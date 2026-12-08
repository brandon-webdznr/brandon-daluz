import { ArrowUpRight, Globe, Mail } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { GithubIcon } from '@/components/github-icon'

const channels = [
  {
    href: 'mailto:info@webdznr.io',
    icon: Mail,
    label: 'Email',
    value: 'info@webdznr.io',
    external: false,
  },
  {
    href: 'https://webdznr.io',
    icon: Globe,
    label: 'Agency website',
    value: 'webdznr.io',
    external: true,
  },
  {
    href: 'https://github.com/brandon-webdznr',
    icon: GithubIcon,
    label: 'GitHub',
    value: 'brandon-webdznr',
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-8 pb-16 md:py-12 md:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading id="contact-heading" eyebrow="Contact" title="Let's talk" />
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Have a project in mind or just want to talk shop? Reach out.
          </p>
        </Reveal>
        <ul className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {channels.map(({ href, icon: Icon, label, value, external }, index) => (
            <li key={href}>
              <Reveal delay={index * 100} className="h-full">
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex h-full items-center gap-5 rounded-xl border border-border bg-card p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 lg:gap-4 lg:p-6"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-sm text-muted-foreground">{label}</span>
                    <span className="break-words text-xl font-semibold transition-colors group-hover:text-primary-text sm:text-2xl lg:text-lg xl:text-xl">
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
