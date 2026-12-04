'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import BriefForm from '@/components/BriefForm'

const display = { fontFamily: 'var(--font-bebas-neue), sans-serif' }

/**
 * A "Send a brief" link. It is a real link to /contact, and on a plain click it opens the
 * short brief form over the page instead, so nobody has to leave what they were reading.
 */
export default function BriefLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <Link
        href="/contact"
        className={className}
        onClick={(e) => {
          // The contact page already shows the form; a modified click (new tab) stays a normal link.
          if (pathname === '/contact' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
          e.preventDefault()
          setOpen(true)
        }}
      >
        {children}
      </Link>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center overflow-y-auto p-4 md:p-8 bg-black/90 backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Send a brief"
              className="relative w-full max-w-xl bg-[#0b0b0b] border border-[#262626] p-6 sm:p-9 my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
              >
                Close
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <h2 className="text-white leading-none mb-3" style={{ ...display, fontSize: 'clamp(40px, 6vw, 56px)' }}>
                Send a brief
              </h2>
              <p className="text-[#a3a3a3] leading-relaxed mb-7">
                Tell us what the film has to do. We come back with a creative brief and a quote.
              </p>
              <BriefForm />
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
