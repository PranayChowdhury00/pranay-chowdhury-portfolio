import { Mail, MapPin } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import ContactForm from './ContactForm.jsx'
import CVButton from './CVButton.jsx'
import { LinkedInIcon, WhatsAppIcon } from './BrandIcons.jsx'
import { PROFILE } from '../data/profile.js'

function ContactLink({ href, icon, label, value, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="card card-hover flex items-center gap-4 p-4"
    >
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-wider text-muted">{label}</span>
        <span className="block truncate text-sm font-medium sm:text-base">{value}</span>
      </span>
    </a>
  )
}

export default function Contact() {
  return (
    <Section
      id="contact"
      number="07"
      eyebrow="Contact"
      title="Let's talk"
      intro="Interested in working together or have a question about my experience? Send a message or reach out directly."
      className="bg-surface2/30"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <Reveal className="space-y-4">
          <ContactLink
            href={`mailto:${PROFILE.email}`}
            label="Email"
            value={PROFILE.email}
            icon={<Mail className="h-5 w-5" aria-hidden="true" />}
          />
          <ContactLink
            href={PROFILE.whatsappLink}
            external
            label="WhatsApp"
            value={PROFILE.whatsappDisplay}
            icon={<WhatsAppIcon className="h-5 w-5" />}
          />
          <ContactLink
            href={PROFILE.linkedin}
            external
            label="LinkedIn"
            value="linkedin.com/in/pranay-chowdhury"
            icon={<LinkedInIcon className="h-5 w-5" />}
          />
          <p className="flex items-center gap-2 px-1 pt-1 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            {PROFILE.location}
          </p>
          <div className="pt-2">
            <CVButton variant="secondary" className="w-full sm:w-auto">
              Download My CV
            </CVButton>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
