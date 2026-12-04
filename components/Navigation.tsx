'use client'

import { useEffect, useRef, useState } from 'react'
import BriefLink from '@/components/BriefLink'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { label: 'Films', href: '/work', note: 'Eight films, best first. Every frame made with AI.', clip: '/work/fizz-preview.mp4' },
  { label: "How it's made", href: '/how-we-make-an-ai-brand-film', note: 'Brief, brand world, boards, generation, edit, delivery.', clip: '/work/last-resort-preview.mp4' },
  { label: 'Studio', href: '/about', note: 'A boutique AI film studio in Calgary, for brands across the US and Canada.', clip: '/work/makers-mark-preview.mp4' },
  { label: 'Send a brief', href: '/contact', note: 'Tell us what the film has to do. We come back with a creative brief and a quote.', clip: '/work/folks-hr-preview.mp4' },
]

/** Button label that rolls up on hover. The second copy is hidden from screen readers. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="rx-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export default function Navigation() {
  const pathname = usePathname()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [clip, setClip] = useState<string | null>(null)
  const lastY = useRef(0)
  const clipRef = useRef<HTMLVideoElement>(null)

  // Solid after the first screen; hide while scrolling down, show on any scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > window.innerHeight * 0.6)
      setHidden(y > 160 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y < 160) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const v = clipRef.current
    if (!v) return
    if (clip && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {})
    else v.pause()
  }, [clip])

  const isOn = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <nav
        aria-label="Main"
        className={`fixed top-0 left-0 right-0 z-50 transition-[transform,background-color,border-color] duration-[450ms] ease-[var(--rx-ease)] border-b ${
          solid && !open ? 'bg-[#080808]/90 backdrop-blur-md border-[#1a1a1a]' : 'bg-transparent border-transparent'
        } ${hidden && !open ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          <Link href="/" className="font-display text-2xl tracking-[0.18em] text-white whitespace-nowrap">
            RUMINATE X
          </Link>

          <div className="hidden lg:flex items-center gap-9 text-[13px] text-[#cfcfcb]">
            {LINKS.slice(0, 3).map((l) => (
              <Link key={l.href} href={l.href} className="group inline-flex items-center gap-2 hover:text-white transition-colors">
                <span
                  className={`w-[5px] h-[5px] bg-[#ebff00] transition-transform duration-300 ${
                    isOn(l.href) ? 'scale-100' : 'scale-0 group-hover:scale-100'
                  }`}
                />
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <BriefLink className="rx-btn rx-btn-y">
                <Roll>Send a brief</Roll>
              </BriefLink>
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="rx-menu"
              className="relative h-11 w-11 text-white"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span className={`rx-burger ${open ? 'is-open' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen menu */}
      <div
        id="rx-menu"
        className={`rx-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        onMouseLeave={() => setClip(null)}
      >
        <ul onMouseLeave={() => setClip(null)}>
          {LINKS.map((l) => (
            <li key={l.href} onMouseEnter={() => setClip(l.clip)}>
              <Link
                href={l.href}
                tabIndex={open ? 0 : -1}
                onFocus={() => setClip(l.clip)}
                onClick={() => setOpen(false)}
                className={isOn(l.href) ? 'is-on' : ''}
              >
                {l.label}
              </Link>
              <span className="rx-menu-note">{l.note}</span>
            </li>
          ))}
        </ul>
        <div className={`rx-menu-clip ${clip ? 'is-on' : ''}`} aria-hidden="true">
          <video ref={clipRef} src={clip ?? undefined} muted loop playsInline preload="none" />
        </div>
        <div className="rx-menu-foot">
          <a href="mailto:abhi@paperkites.co" tabIndex={open ? 0 : -1}>abhi@paperkites.co</a>
          <Link href="/services" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>All services</Link>
          <Link href="/blog" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Guides</Link>
        </div>
      </div>
    </>
  )
}
