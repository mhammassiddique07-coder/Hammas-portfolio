const tones = {
  black: 'bg-black text-white',
  ink: 'bg-neutral-950 text-white',
  white: 'bg-white text-black',
  mist: 'bg-mist text-black',
  gray: 'bg-neutral-100 text-black',
}

export default function Section({ tone = 'white', id, className = '', children }) {
  return (
    <section id={id} className={`${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-site px-5 py-16 md:py-24">{children}</div>
    </section>
  )
}

// Small pill label used above headings throughout the original site.
export function Badge({ tone = 'dark', children }) {
  const cls =
    tone === 'dark' ? 'bg-black text-white' : tone === 'glass' ? 'bg-white/15 text-white' : 'bg-white text-black'
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-medium tracking-wide ${cls}`}>
      {children}
    </span>
  )
}

export function PageHero({ image, children, aside }) {
  return (
    <section
      className="relative overflow-hidden bg-black text-white"
      style={image ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
    >
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-site items-center gap-10 px-5 py-16 md:py-24 lg:grid-cols-2">
        <div>{children}</div>
        {aside && <div>{aside}</div>}
      </div>
    </section>
  )
}
