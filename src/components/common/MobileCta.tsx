import { useEffect, useState } from 'react'
import { site } from '@/data/site'
import { WhatsappIcon } from '@/components/ui/SocialIcons'
import { trackEvent } from '@/lib/analytics'
import { scrollToId } from '@/utils/scroll'

/**
 * Sticky contact bar for phones only. Hides itself while the contact form is on screen
 * so it never covers the form. WhatsApp shows only when a number is configured.
 */
export function MobileCta() {
  const [hide, setHide] = useState(false)
  const wa = site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}` : ''

  useEffect(() => {
    let io: IntersectionObserver | undefined
    let tries = 0
    const attach = () => {
      const el = document.getElementById('contact')
      if (!el) { if (tries++ < 40) setTimeout(attach, 150); return }
      io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.15 })
      io.observe(el)
    }
    attach()
    return () => io?.disconnect()
  }, [])

  return (
    <div
      aria-hidden={hide}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${hide ? 'pointer-events-none translate-y-full' : 'translate-y-0'}`}
    >
      <div className="flex gap-3">
        <a
          href="#contact"
          tabIndex={hide ? -1 : 0}
          onClick={(e) => { e.preventDefault(); trackEvent('cta_click', { location: 'mobile_bar', type: 'contact' }); scrollToId('contact') }}
          className="flex-1 bg-accent px-4 py-3 text-center font-display text-sm font-semibold uppercase tracking-wider text-bg"
        >
          Let&apos;s Talk
        </a>
        {wa && (
          <a
            href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with GROVIX on WhatsApp" tabIndex={hide ? -1 : 0}
            onClick={() => trackEvent('cta_click', { location: 'mobile_bar', type: 'whatsapp' })}
            className="grid w-12 place-items-center border border-line text-white"
          >
            <WhatsappIcon />
          </a>
        )}
      </div>
    </div>
  )
}
