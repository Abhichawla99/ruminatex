'use client'

import { useEffect, useRef } from 'react'
import VideoModal from '@/components/VideoModal'
import { formatRuntime, getPoster, kindLabel, type PortfolioItem } from '@/lib/portfolio'

const display = { fontFamily: 'var(--font-bebas-neue), sans-serif' }

/**
 * The homepage films: one film per screen. Each stage sticks to the top of the window and the next one
 * slides up over it, while the covered film shrinks a little and dims. A film's loop plays only while
 * it is the one on screen. Sizes and the shrink/dim live in globals.css (.rx-stage, .rx-stage-card).
 */
export default function FilmStack({ films }: { films: PortfolioItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const stages = Array.from(root.querySelectorAll<HTMLElement>('[data-stage]'))
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const rects = stages.map((s) => s.getBoundingClientRect())
      stages.forEach((stage, i) => {
        const next = rects[i + 1]
        // 0 while the film is in the clear, 1 once the next film has slid all the way over it.
        const covered = next ? Math.min(1, Math.max(0, 1 - next.top / vh)) : 0
        if (!still) stage.style.setProperty('--p', covered.toFixed(3))
        const video = stage.querySelector('video')
        if (!video || still) return
        const onScreen = rects[i].top < vh * 0.75 && rects[i].bottom > vh * 0.25 && covered < 0.98
        if (onScreen && video.paused) video.play().catch(() => {})
        else if (!onScreen && !video.paused) video.pause()
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={rootRef} className="rx-stack">
      {films.map((film) => {
        const runtime = formatRuntime(film.durationSeconds)
        const meta = [film.category, film.kind ? kindLabel[film.kind] : null].filter(Boolean).join(' · ')
        return (
          <div key={film.id} data-stage className="rx-stage" data-cursor={runtime ? `Play ${runtime}` : 'Play'}>
            <VideoModal
              youtubeId={film.youtubeId}
              title={film.title}
              vertical={film.vertical}
              src={film.film}
              poster={getPoster(film)}
              className="rx-stage-card group outline-none focus-visible:ring-2 focus-visible:ring-[#ebff00]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getPoster(film)}
                alt={`${film.title}, ${film.client}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {film.preview && (
                <video
                  src={film.preview}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              {/* Only the bottom edge is shaded, under the caption. The rest of the frame plays clean. */}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#080808]/85 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-8">
                <div>
                  <p className="text-white/70 text-[11px] uppercase tracking-[0.28em] mb-2">{meta}</p>
                  <h3 className="text-white leading-[0.95]" style={{ ...display, fontSize: 'clamp(26px, 3.2vw, 52px)' }}>
                    {film.title}
                  </h3>
                </div>
                <span className="shrink-0 inline-flex items-center gap-2 font-mono-rx text-xs text-white/80 tabular-nums transition-colors group-hover:text-[#ebff00]">
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 4v16l14-8z" />
                  </svg>
                  {runtime ?? 'Play'}
                </span>
              </div>
              <div aria-hidden="true" className="rx-stage-dim" />
            </VideoModal>
          </div>
        )
      })}
    </div>
  )
}
