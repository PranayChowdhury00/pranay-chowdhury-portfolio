import { ExternalLink, Plus } from 'lucide-react'
import { Icon } from '../lib/icons.jsx'
import { GithubIcon } from './BrandIcons.jsx'
import Reveal from './Reveal.jsx'

// Card widths: 1 column on mobile, 2 on tablet, 3 on desktop. Rows are centered,
// so a last row with fewer cards never looks lopsided. (gap-6 = 1.5rem)
const ITEM_WIDTH = 'w-full md:w-[calc(50%_-_0.75rem)] xl:w-[calc((100%_-_3rem)_/_3)]'

const MAX_HIGHLIGHTS = 5
const MAX_TAGS = 7

function BrowserDots() {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex h-7 items-center gap-1.5 border-b border-line/60 bg-surface/95 px-3" aria-hidden="true">
      <span className="h-2 w-2 rounded-full bg-line" />
      <span className="h-2 w-2 rounded-full bg-line" />
      <span className="h-2 w-2 rounded-full bg-line" />
    </div>
  )
}

function Thumbnail({ project }) {
  const { image, title, icon, live } = project

  const media = image ? (
    <img
      src={image}
      alt={`Screenshot of ${title}`}
      loading="lazy"
      decoding="async"
      width="640"
      height="400"
      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
    />
  ) : (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-accent/15 via-surface2 to-accent2/15 text-muted"
      role="img"
      aria-label={`Screenshot placeholder for ${title}`}
    >
      <Icon name={icon} className="h-9 w-9 text-accent" />
      <span className="text-[11px] font-medium uppercase tracking-wider">Screenshot coming soon</span>
    </div>
  )

  const frame = (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line/70 bg-surface2">
      <BrowserDots />
      <div className="absolute inset-x-0 bottom-0 top-7 overflow-hidden">{media}</div>
    </div>
  )

  if (live) {
    return (
      <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`Open live demo of ${title}`} className="block">
        {frame}
      </a>
    )
  }
  return frame
}

function ActionButton({ href, icon, label, soonLabel, primary }) {
  const base =
    'inline-flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition duration-200'
  if (!href) {
    return (
      <span
        className={`${base} cursor-not-allowed border border-dashed border-line text-muted`}
        aria-disabled="true"
        title="Link will be added soon"
      >
        {icon}
        {soonLabel}
      </span>
    )
  }
  const style = primary
    ? 'bg-gradient-to-r from-accent to-accent2 text-white hover:brightness-110 dark:text-slate-950'
    : 'border border-line bg-surface/70 text-ink hover:border-accent hover:text-accent'
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${style}`}>
      {icon}
      {label}
    </a>
  )
}

export default function ProjectCard({ project, delay = 0 }) {
  if (project.placeholder) {
    return (
      <Reveal as="li" delay={delay} className={`${ITEM_WIDTH} flex`}>
        <div className="flex min-h-[20rem] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-line p-8 text-center text-muted">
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

  const { title, category, description, contribution = [], features = [], tags = [], highlight, live, github } = project

  // One compact list: what I did + key features, capped so cards stay a similar height.
  const points = [...contribution, ...features]
  const shownPoints = points.slice(0, MAX_HIGHLIGHTS)
  const hiddenPoints = points.length - shownPoints.length
  const pointsLabel = contribution.length && features.length ? 'Highlights' : contribution.length ? 'My contribution' : 'Key features'

  const shownTags = tags.slice(0, MAX_TAGS)
  const hiddenTags = tags.length - shownTags.length

  return (
    <Reveal as="li" delay={delay} className={`${ITEM_WIDTH} flex`}>
      <article className="card card-hover group flex w-full flex-col overflow-hidden">
        <Thumbnail project={project} />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">{category}</p>
          <h3 className="mt-2 text-lg font-semibold leading-snug sm:text-xl">{title}</h3>
          {highlight && (
            <p className="mt-2 w-fit rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent">{highlight}</p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>

          {shownPoints.length > 0 && (
            <div className="mt-4 border-t border-line/60 pt-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink/80">{pointsLabel}</p>
              <ul className="space-y-1.5 text-sm text-muted">
                {shownPoints.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
                {hiddenPoints > 0 && <li className="pl-3 text-xs text-muted/80">+{hiddenPoints} more</li>}
              </ul>
            </div>
          )}

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {shownTags.length > 0 ? (
              <>
                {shownTags.map((t) => (
                  <li key={t} className="chip !px-2.5 !py-0.5 !text-[11px]">
                    {t}
                  </li>
                ))}
                {hiddenTags > 0 && <li className="chip !px-2.5 !py-0.5 !text-[11px] text-muted">+{hiddenTags}</li>}
              </>
            ) : (
              <li className="chip border-dashed !bg-transparent !px-2.5 !py-0.5 !text-[11px] text-muted">Tech stack to be added</li>
            )}
          </ul>

          <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
            <ActionButton
              primary
              href={live}
              label="Live Demo"
              soonLabel="Demo soon"
              icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
            />
            <ActionButton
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