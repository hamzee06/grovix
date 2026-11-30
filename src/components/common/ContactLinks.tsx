import { Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { site } from '@/data/site'
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from '@/components/ui/SocialIcons'

interface Item { label: string; icon: ReactNode; href: string; display: string; placeholder: string }

export function getContactItems(): Item[] {
  return [
    { label: 'Business Email', icon: <Mail size={18} aria-hidden="true" />, href: site.email ? `mailto:${site.email}` : '', display: site.email, placeholder: 'your-email@yourdomain.com' },
    { label: 'WhatsApp', icon: <WhatsappIcon />, href: site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}` : '', display: site.whatsapp ? `+${site.whatsapp.replace(/\D/g, '')}` : '', placeholder: '+00 000 000 0000' },
    { label: 'LinkedIn', icon: <LinkedinIcon />, href: site.linkedin, display: 'LinkedIn', placeholder: 'LinkedIn page' },
    { label: 'Instagram', icon: <InstagramIcon />, href: site.instagram, display: 'Instagram', placeholder: 'Instagram profile' },
    { label: 'Facebook', icon: <FacebookIcon />, href: site.facebook, display: 'Facebook', placeholder: 'Facebook page' },
  ]
}

/** Renders a real link when configured, otherwise a clearly marked, non-clickable placeholder. */
export function ContactRow({ item }: { item: Item }) {
  const external = !item.href.startsWith('mailto:')
  if (item.href) {
    return (
      <a
        href={item.href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
      >
        <span className="text-white transition-colors group-hover:text-accent">{item.icon}</span>
        <span className="break-all">{item.display}</span>
      </a>
    )
  }
  return (
    <span className="flex items-center gap-3 text-sm text-muted/70">
      <span className="text-muted/60">{item.icon}</span>
      <span>{item.label}</span>
      {site.showPlaceholderHints && <span className="placeholder-hint">Add in .env</span>}
    </span>
  )
}
