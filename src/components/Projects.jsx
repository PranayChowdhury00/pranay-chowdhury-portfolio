import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'
import { FEATURED_PROJECTS, GALLERY_PROJECTS } from '../data/projects.js'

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
      <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {FEATURED_PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={(i % 3) * 0.06} />
        ))}
      </ul>

      <div className="mt-20">
        <h3 className="text-2xl font-semibold tracking-tight">Website gallery</h3>
        <p className="mt-2 max-w-2xl text-muted">
          Other websites and web applications I have built with frontend technologies.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {GALLERY_PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={(i % 3) * 0.06} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
