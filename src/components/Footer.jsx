import { LinkedInIcon, WhatsAppIcon, GithubIcon } from './BrandIcons.jsx'
import { Mail } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/profile.js'

export default function Footer() {
  const year = new Date().getFullYear()
  const iconLink =
    'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface/70 text-muted transition hover:border-accent hover:text-accent'

  return (
    <footer className="border-t border-line/70 py-10">
      <div className="container-x flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-base font-bold">{PROFILE.name}</p>
          <p className="mt-1 text-sm text-muted">{PROFILE.tagline}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted">
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-2">
          <a href={`mailto:${PROFILE.email}`} className={iconLink} aria-label="Email Pranay">
            <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <a href={PROFILE.whatsappLink} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="WhatsApp">
            <WhatsAppIcon className="h-[18px] w-[18px]" />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="LinkedIn profile">
            <LinkedInIcon className="h-[18px] w-[18px]" />
          </a>
          {PROFILE.github && (
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="GitHub profile">
              <GithubIcon className="h-[18px] w-[18px]" />
            </a>
          )}
        </div>
      </div>
      <p className="container-x mt-8 text-center text-xs text-muted">
        &copy; {year} {PROFILE.name}. Built with React, Vite and Tailwind CSS.
      </p>
    </footer>
  )
}
