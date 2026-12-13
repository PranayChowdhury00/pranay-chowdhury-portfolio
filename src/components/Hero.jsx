import { m } from 'framer-motion'
import { ArrowRight, Briefcase, MapPin } from 'lucide-react'
import Button from './Button.jsx'
import CVButton from './CVButton.jsx'
import { ASSETS, HERO_STATS, PROFILE } from '../data/profile.js'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function Hero() {
  const { photo } = ASSETS
  return (
    <section id="top" aria-labelledby="hero-title" className="hero-bg relative overflow-hidden pt-28 sm:pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-12 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28">
        <div>
          <m.p {...fade(0)} className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-xs font-medium text-muted">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {PROFILE.location}
          </m.p>

          <m.h1 {...fade(0.05)} id="hero-title" className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </m.h1>
          <m.p {...fade(0.1)} className="mt-3 text-base font-medium text-accent sm:text-lg">
            {PROFILE.tagline}
          </m.p>

          <m.p {...fade(0.15)} className="mt-6 font-display text-2xl font-semibold leading-snug sm:text-3xl">
            <span className="gradient-text">{PROFILE.headline}</span>
          </m.p>
          <m.p {...fade(0.2)} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {PROFILE.intro}
          </m.p>

          <m.div {...fade(0.25)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CVButton />
            <Button variant="secondary" href="#projects">
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="ghost" href="#contact">
              Contact Me
            </Button>
          </m.div>

          <m.dl {...fade(0.3)} className="mt-12 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
            {HERO_STATS.map((s) => (
              <div key={s.label} className="card flex flex-col p-4">
                <dt className="order-2 mt-1 text-xs leading-snug text-muted">{s.label}</dt>
                <dd className="font-display text-xl font-bold sm:text-2xl">{s.value}</dd>
              </div>
            ))}
          </m.dl>
        </div>

        <m.div {...fade(0.2)} className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="rounded-[2rem] bg-gradient-to-br from-accent/70 via-accent2/40 to-transparent p-[2px] shadow-soft">
            <div className="overflow-hidden rounded-[calc(2rem-2px)] bg-white">
              <picture>
                <source srcSet={photo.webp} type="image/webp" />
                <img
                  src={photo.jpg}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  fetchpriority="high" /* lowercase is correct for React 18; use fetchPriority on React 19 */
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </picture>
            </div>
          </div>
          <div className="glass absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-soft sm:-left-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">{PROFILE.role}</p>
              <p className="text-xs text-muted">{PROFILE.company}</p>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  )
}
