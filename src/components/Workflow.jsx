import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { Icon } from '../lib/icons.jsx'
import { WORKFLOW } from '../data/profile.js'

export default function Workflow() {
  return (
    <Section
      id="workflow"
      number="06"
      eyebrow="Workflow"
      title="How I approach problems"
      intro="A simple, repeatable process that keeps the work clear, tested and easy to maintain."
    >
      <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WORKFLOW.map((step, i) => (
          <Reveal as="li" key={step.title} delay={(i % 3) * 0.06}>
            <div className="card card-hover relative h-full p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon name={step.icon} className="h-5 w-5" />
                </span>
                <span className="font-display text-3xl font-bold text-line" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-lg font-semibold leading-snug">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
