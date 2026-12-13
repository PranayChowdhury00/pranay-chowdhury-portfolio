import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { Icon } from '../lib/icons.jsx'
import { ABOUT } from '../data/profile.js'

export default function About() {
  return (
    <Section id="about" number="01" eyebrow="About" title="A practical IT professional who likes building things">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {ABOUT.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <dl className="grid gap-4 pt-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-ink">Languages</dt>
              <dd>{ABOUT.languages.join(' · ')}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Outside work</dt>
              <dd>{ABOUT.interests.join(' · ')}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">What I work with</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {ABOUT.highlights.map((h) => (
              <li key={h.label} className="card card-hover flex items-center gap-3 p-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon name={h.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="text-sm font-medium leading-snug">{h.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
