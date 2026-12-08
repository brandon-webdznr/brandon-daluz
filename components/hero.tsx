import { ArrowUpRight, Mail } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(80svh-4rem)] items-center"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary-text">
            Web Developer in Seminole, FL
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h1
            id="hero-heading"
            className="mt-5 text-5xl font-bold leading-none tracking-tight text-balance sm:text-7xl lg:text-8xl"
          >
            Brandon Da Luz
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl">
            I build fast, clean websites for small businesses across the US.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href="mailto:info@webdznr.io"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 motion-reduce:hover:translate-y-0"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email Me
            </a>
            <a
              href="https://webdznr.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-primary/60 px-6 font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary-text motion-reduce:hover:translate-y-0"
            >
              Visit Web.dznr
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
