'use client'

import { useEffect, useRef, useState } from 'react'
import VideoModal from '@/components/VideoModal'
import { formatRuntime, getPoster, kindLabel, type PortfolioItem } from '@/lib/portfolio'

const display = { fontFamily: 'var(--font-bebas-neue), sans-serif' }

interface FilmCardProps {
  film: PortfolioItem
  index: number
  /** lead: full-width, preview always playing. tile: preview plays on hover (or when on screen on touch). */
  variant?: 'lead' | 'tile'
  /** Print the description under the tile (the work page does, the homepage doesn't). */
  showDescription?: boolean
}

export default function FilmCard({ film, index, variant = 'tile', showDescription = false }: FilmCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const isLead = variant === 'lead'
  const runtime = formatRuntime(film.durationSeconds)
  const number = String(index + 1).padStart(2, '0')
  const meta = [film.category, film.kind ? kindLabel[film.kind] : null].filter(Boolean).join(' · ')

  // Lead plays whenever it is on screen. Tiles play on screen only on touch devices, where hover doesn't exist.
  useEffect(() => {
    const video = videoRef.current
    const card = cardRef.current
    if (!video || !card) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const touch = window.matchMedia('(hover: none)').matches
    if (!isLead && !touch) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(card)
    return () => io.disconnect()
  }, [isLead])

  const onEnter = () => {
    if (isLead || !videoRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    videoRef.current.currentTime = 0
    videoRef.current.play().catch(() => {})
  }
  const onLeave = () => {
    if (isLead || !videoRef.current) return
    videoRef.current.pause()
    setPlaying(false)
  }

  return (
    <div ref={cardRef} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <VideoModal
        youtubeId={film.youtubeId}
        title={film.title}
        className={`group relative block overflow-hidden bg-[#0d0d0d] w-full outline-none focus-visible:ring-2 focus-visible:ring-[#ebff00] ${
          isLead ? 'aspect-[4/5] sm:aspect-video lg:aspect-[21/9]' : 'aspect-video'
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getPoster(film)}
          alt={`${film.title}, ${film.client}`}
          loading={isLead ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
        />
        {film.preview && (
          <video
            ref={videoRef}
            src={film.preview}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={() => setPlaying(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              playing ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Shade: heavier at the bottom where the type sits */}
        <div
          className={`absolute inset-0 ${
            isLead
              ? 'bg-gradient-to-t from-[#080808] via-[#080808]/40 to-[#080808]/10 lg:bg-gradient-to-r lg:from-[#080808]/90 lg:via-[#080808]/30 lg:to-transparent'
              : 'bg-gradient-to-t from-[#080808]/95 via-[#080808]/10 to-transparent'
          }`}
        />

        {/* Top row: number and runtime */}
        <div className="absolute top-0 left-0 right-0 flex justify-between items-start p-5 md:p-6 text-xs uppercase tracking-[0.25em]">
          <span className="text-[#ebff00]" style={{ ...display, fontSize: isLead ? 28 : 22, letterSpacing: '0.05em' }}>
            {number}
          </span>
          {runtime && <span className="text-white/60 tabular-nums">{runtime}</span>}
        </div>

        {/* Bottom: title block */}
        <div className={`absolute bottom-0 left-0 right-0 ${isLead ? 'p-6 md:p-10 lg:p-14 lg:max-w-[60%]' : 'p-5 md:p-6'}`}>
          <p className="text-[#ebff00] text-[11px] uppercase tracking-[0.3em] mb-3">{meta}</p>
          <h3
            className="text-white leading-[0.9] mb-2"
            style={{ ...display, fontSize: isLead ? 'clamp(40px, 6vw, 104px)' : 'clamp(22px, 3vw, 40px)' }}
          >
            {film.title}
          </h3>
          <p className="text-white/50 text-sm">{film.client}</p>
          {isLead && (
            <>
              <p className="hidden lg:block text-[#a3a3a3] text-base leading-relaxed mt-5 max-w-lg">{film.description}</p>
              <span className="mt-5 lg:mt-7 inline-flex items-center gap-3 bg-[#ebff00] text-[#080808] font-bold text-xs uppercase tracking-[0.25em] px-6 py-3.5 transition-colors duration-200 group-hover:bg-white">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 4v16l14-8z" />
                </svg>
                Play film{runtime ? ` · ${runtime}` : ''}
              </span>
            </>
          )}
        </div>

        {/* Tile play mark: slides in on hover */}
        {!isLead && (
          <span className="absolute bottom-5 right-5 md:bottom-6 md:right-6 w-11 h-11 bg-[#ebff00] text-[#080808] flex items-center justify-center translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 4v16l14-8z" />
            </svg>
          </span>
        )}
      </VideoModal>

      {showDescription && !isLead && (
        <p className="text-[#888888] text-sm leading-relaxed mt-4 max-w-xl">{film.description}</p>
      )}
    </div>
  )
}
