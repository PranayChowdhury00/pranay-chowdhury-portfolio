import { ExternalLink, Plus } from 'lucide-react'
import { Icon } from '../lib/icons.jsx'
import { GithubIcon } from './BrandIcons.jsx'
import Reveal from './Reveal.jsx'

function Thumbnail({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
        width="640"
        height="360"
        className="aspect-video w-full object-cover"
      />
    )
  }
  // Honest placeholder until a real screenshot is added in /src/data/projects.js
  return (
    <div
      className="relative flex aspect-video w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-accent/15 via-surface2 to-accent2/15 text-muted"
      role="img"
      aria-label={`Screenshot placeholder for ${project.title}`}
    >
      <Icon name={project.icon} className="h-10 w-10 text-accent" />
      <span className="text-xs font-medium uppercase tracking-wider">Screenshot coming soon</span>
    </div>
  )
}

function LinkButton({ href, icon, label, soonLabel }) {
  const base =
    'inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition'
  if (!href) {
    return (
      <span className={`${base} cursor-not-allowed border-dashed border-line text-muted`} aria-disabled="true" title="Link will be added soon">
        {icon}
        {soonLabel}
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} border-line bg-surface/70 hover:border-accent hover:text-accent`}
    >
      {icon}
      {label}
    </a>
  )
}

export default function ProjectCard({ project, delay = 0 }) {
  if (project.placeholder) {
    return (
      <Reveal as="li" delay={delay} className="h-full">
        <div className="flex h-full min-h-[18rem] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-line p-8 text-center text-muted">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface2">
            <Plus className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="font-medium text-ink">More websites coming soon</p>
          <p className="text-sm">
            Add a new entry to <code className="rounded bg-surface2 px-1.5 py-0.5 text-xs">GALLERY_PROJECTS</code> and it appears here.
          </p>
        </div>
      </Reveal>
    )
  }

  const { title, category, description, contribution, features, tags, highlight, live, github } = project
  return (
    <Reveal as="li" delay={delay} className="h-full">
      <article className="card card-hover flex h-full flex-col overflow-hidden">
        <Thumbnail project={project} />
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-accent">{category}</p>
          <h3 className="mt-2 text-xl font-semibold leading-snug">{title}</h3>
          {highlight && <p className="mt-2 inline-flex w-fit rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent">{highlight}</p>}
          <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>

          {contribution.length > 0 && (
            <div className="mt-4">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider">My contribution</p>
              <ul className="space-y-1 text-sm text-muted">
                {contribution.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {features.length > 0 && (
            <div className="mt-4">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider">Key features</p>
              <ul className="space-y-1 text-sm text-muted">
                {features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {tags.length > 0 ? (
              tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))
            ) : (
              <li className="chip border-dashed bg-transparent text-muted">Tech stack to be added</li>
            )}
          </ul>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <LinkButton
              href={live}
              label="Live Demo"
              soonLabel="Demo link soon"
              icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
            />
            <LinkButton
              href={github}
              label="GitHub"
              soonLabel="GitHub soon"
              icon={<GithubIcon className="h-4 w-4" />}
            />
          </div>
        </div>
      </article>
    </Reveal>
  )
}
