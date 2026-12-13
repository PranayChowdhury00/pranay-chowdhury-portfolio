import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'
import { FEATURED_PROJECTS, GALLERY_PROJECTS } from '../data/projects.js'

// Flex + centered rows: any number of cards looks balanced (no lonely card stuck on the left).
const GRID = 'flex flex-wrap justify-center gap-6'

export default function Projects() {
  return (
    <Section
      id="projects"
      number="05"
      eyebrow="Projects"
      title="Featured projects"
      intro="Practical tools and workflows built for real use. Live demo and GitHub buttons activate as soon as links are added."
      className="bg-surface2/30"
    >
      <ul className={GRID}>
        {FEATURED_PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={(i % 3) * 0.06} />
        ))}
      </ul>

      <div className="mt-24">
        <div className="mb-10 flex items-center gap-4">
          <h3 className="whitespace-nowrap text-2xl font-semibold tracking-tight">Website gallery</h3>
          <span className="h-px flex-1 bg-line/70" aria-hidden="true" />
        </div>
        <p className="-mt-6 mb-8 max-w-2xl text-muted">
          Other websites and web applications I have built with frontend technologies.
        </p>
        <ul className={GRID}>
          {GALLERY_PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={(i % 3) * 0.06} />
          ))}
        </ul>
      </div>
    </Section>
  )
}