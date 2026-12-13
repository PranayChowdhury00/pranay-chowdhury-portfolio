import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { Icon } from '../lib/icons.jsx'
import { SKILL_GROUPS } from '../data/profile.js'

export default function Skills() {
  return (
    <Section
      id="skills"
      number="04"
      eyebrow="Skills"
      title="Tools and strengths"
      intro="Grouped by area. No made-up percentages: skills I use in my work are listed plainly, and technologies I have only used in personal or academic projects are shown separately."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal as="li" key={group.title} delay={(i % 3) * 0.05}>
            <div className="card card-hover h-full p-6">
              <h3 className="mb-4 flex items-center gap-3 text-base font-semibold">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon name={group.icon} className="h-[18px] w-[18px]" />
                </span>
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className={`chip ${item.level === 'exposure' ? 'border-dashed bg-transparent text-muted' : ''}`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
              {group.note && <p className="mt-4 text-xs leading-relaxed text-muted">{group.note}</p>}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
