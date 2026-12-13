import { Award, GraduationCap, HeartHandshake } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { CERTIFICATES, EDUCATION, EXPERIENCE, VOLUNTEERING } from '../data/profile.js'

function MiniTimeline({ icon: IconCmp, title, children }) {
  return (
    <Reveal className="card p-6">
      <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">
        <IconCmp className="h-5 w-5 text-accent" aria-hidden="true" />
        {title}
      </h3>
      <ul className="space-y-5">{children}</ul>
    </Reveal>
  )
}

export default function Experience() {
  return (
    <Section
      id="experience"
      number="02"
      eyebrow="Experience"
      title="Where I work and what I do"
      intro="Hands-on IT and operations work, supporting students and keeping digital systems running smoothly."
    >
      {/* Main timeline */}
      <ol className="relative ml-3 border-l border-line pl-8 sm:ml-4 sm:pl-10">
        <li className="relative">
          <span
            className="absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-bg sm:-left-[49px]"
            aria-hidden="true"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
          </span>
          <Reveal className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold sm:text-2xl">{EXPERIENCE.role}</h3>
                <p className="mt-1 font-medium text-accent">{EXPERIENCE.company}</p>
              </div>
              <div className="text-right text-sm">
                <p className="font-medium">{EXPERIENCE.period}</p>
                <p className="text-muted">{EXPERIENCE.duration}</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm leading-relaxed text-muted sm:grid-cols-2 sm:text-base">
              {EXPERIENCE.responsibilities.map((r) => (
                <li key={r} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      </ol>

      {/* Education, certificates, volunteering */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <MiniTimeline icon={GraduationCap} title="Education">
          {EDUCATION.map((e) => (
            <li key={e.title}>
              <p className="font-semibold leading-snug">{e.title}</p>
              <p className="text-sm text-accent">{e.place}</p>
              <p className="text-xs text-muted">{e.period}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{e.detail}</p>
            </li>
          ))}
        </MiniTimeline>

        <MiniTimeline icon={Award} title="Certificates">
          {CERTIFICATES.map((c) => (
            <li key={c.title}>
              <p className="font-semibold leading-snug">{c.title}</p>
              <p className="text-sm text-accent">{c.issuer}</p>
              <p className="text-xs text-muted">{c.date}</p>
            </li>
          ))}
        </MiniTimeline>

        <MiniTimeline icon={HeartHandshake} title="Volunteering">
          {VOLUNTEERING.map((v) => (
            <li key={v.title + v.place}>
              <p className="font-semibold leading-snug">{v.title}</p>
              <p className="text-sm text-accent">{v.place}</p>
              <p className="text-xs text-muted">{v.period}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.detail}</p>
            </li>
          ))}
        </MiniTimeline>
      </div>
    </Section>
  )
}
