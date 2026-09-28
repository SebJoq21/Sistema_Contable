import { SOCIAL_LINKS } from '../../data/content'

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.2v3h2.5v7h2.8Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

type SocialLinksVariant = 'outline' | 'solid'

const CIRCLE: Record<SocialLinksVariant, string> = {
  outline:
    'border border-white/20 text-white hover:border-[#E15B32] hover:bg-[#E15B32]',
  solid: 'bg-[#E15B32] text-white hover:bg-[#c94e2a]',
}

interface SocialLinksProps {
  variant?: SocialLinksVariant
}

// Círculos de redes sociales con enlaces oficiales. variant: outline (footer)
// o solid (tarjeta Contacto directo). Diseño de los círculos sin cambios.
export default function SocialLinks({ variant = 'outline' }: SocialLinksProps) {
  return (
    <div className="flex items-center gap-2">
      <a
        href={SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook de ASESORIA"
        className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${CIRCLE[variant] ?? CIRCLE.outline}`}
      >
        <FacebookIcon />
      </a>
      <a
        href={SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram de ASESORIA"
        className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${CIRCLE[variant] ?? CIRCLE.outline}`}
      >
        <InstagramIcon />
      </a>
    </div>
  )
}
