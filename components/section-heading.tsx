type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
}

export function SectionHeading({ id, eyebrow, title }: SectionHeadingProps) {
  return (
    <div>
      <p className="text-sm font-medium uppercase tracking-widest text-primary-text">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
    </div>
  )
}
