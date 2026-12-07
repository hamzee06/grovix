import { Logo } from '@/components/common/Logo'
import { ContactRow, getContactItems } from '@/components/common/ContactLinks'
import { nav } from '@/data/site'
import { goToSection } from '@/utils/scroll'
import { Link } from '@/lib/router'

const footerServices = [
  { label: 'AI Website Audit', slug: 'ai-generated-website-audit-fix-deployment' },
  { label: 'Web Development', slug: 'custom-website-development' },
  { label: 'SEO', slug: 'seo' },
  { label: 'Social Media Marketing', slug: 'social-media-marketing' },
  { label: 'Meta Ads Management', slug: 'meta-ads-management' },
  { label: 'AI Automation', slug: 'ai-automation' },
  { label: 'n8n Workflow Automation', slug: 'n8n-workflow-automation' },
  { label: 'Business Development', slug: 'lead-generation-prospecting' },
]

export function Footer() {
  const items = getContactItems()
  const go = (e: React.MouseEvent, href: string) => { e.preventDefault(); goToSection(href.slice(1)) }
  const linkCls = 'text-sm text-muted transition-colors hover:text-accent'

  return (
    <footer className="border-t border-line bg-surface pb-16 md:pb-0">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="text-4xl" />
          <p className="mt-4 font-display text-lg text-accent">Built for Growth.</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            We help businesses grow through technology, creativity, and digital strategy.
          </p>
        </div>

        <nav aria-label="Footer quick links" className="md:col-span-2">
          <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-white">Quick Links</h3>
          <ul className="space-y-3">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} onClick={(e) => go(e, n.href)} className={linkCls}>{n.label.replace('Our Work', 'Our Work').replace('About Us', 'About')}</a></li>
            ))}
            <li><Link to="/review" className={linkCls}>Leave a Review</Link></li>
            <li><Link to="/privacy-policy" className={linkCls}>Privacy Policy</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-white">Services</h3>
          <ul className="space-y-3">
            {footerServices.map((s) => (
              <li key={s.slug}><Link to={`/services/${s.slug}`} className={linkCls}>{s.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-white">Contact</h3>
          <ul className="space-y-3">
            {items.map((i) => (<li key={i.label}><ContactRow item={i} /></li>))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-start justify-between gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} VIXROG. All rights reserved.</p>
          <p>Built for Growth.</p>
        </div>
      </div>
    </footer>
  )
}
