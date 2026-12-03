'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Site-wide motion, kept in one place:
 * - adds data-in to [data-reveal] elements the first time they scroll into view
 * - shows a yellow "Play 0:59" tag that follows the pointer over [data-cursor] elements (mouse only)
 */
export default function MotionLayer() {
  const pathname = usePathname()
  const tagRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])'))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-in', ''))
      return
    }
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '')
            revealObserver.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    els.forEach((el) => revealObserver.observe(el))
    return () => revealObserver.disconnect()
  }, [pathname])

  useEffect(() => {
    const tag = tagRef.current
    if (!tag || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0
    const loop = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      tag.style.transform = `translate3d(${x + 14}px, ${y + 14}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor]')
      if (target) {
        tag.textContent = target.dataset.cursor ?? 'Play'
        if (!tag.classList.contains('is-on')) {
          x = tx
          y = ty
        }
        tag.classList.add('is-on')
      } else tag.classList.remove('is-on')
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <div ref={tagRef} className="rx-cursor" aria-hidden="true" />
}
