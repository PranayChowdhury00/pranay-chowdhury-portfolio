import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { Icon } from '../lib/icons.jsx'
import { ACHIEVEMENTS } from '../data/profile.js'

export default function Achievements() {
  return (
    <Section
      id="achievements"
      number="03"
      eyebrow="Achievements"
      title="Highlights so far"
      className="bg-surface2/30"
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal
            as="li"
            key={a.title}
            delay={i * 0.05}
            className={a.featured ? 'sm:col-span-2 lg:row-span-1' : ''}
          >
            <div
              className={`card card-hover h-full p-6 ${
                a.featured ? 'border-accent/40 bg-gradient-to-br from-accent/10 via-surface/70 to-surface/70 sm:p-8' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ${
                    a.featured ? 'h-14 w-14' : 'h-11 w-11'
                  }`}
                >
                  <Icon name={a.icon} className={a.featured ? 'h-7 w-7' : 'h-5 w-5'} />
                </span>
                <div>
                  {a.value && (
                    <p className={`font-display font-bold ${a.featured ? 'text-5xl sm:text-6xl' : 'text-3xl'}`}>
                      <span className="gradient-text">{a.value}</span>
                    </p>
                  )}
                  <h3 className={`font-semibold leading-snug ${a.featured ? 'mt-2 text-xl' : a.value ? 'mt-1 text-base' : 'text-base'}`}>
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
