'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Roll } from '@/components/Navigation'

// The reel's cut list: one entry per shot, in order, with the film it comes from and its length in seconds.
// If the reel is recut, update this from ffprobe on each segment.
const FILM = { L: 'The Last Resort', F: 'Fizz', H: 'Folks HR', M: "Maker's Mark" } as const
const SHOTS: [keyof typeof FILM, number][] = [
  ['L', 0.5], ['F', 0.5], ['H', 0.5], ['M', 0.5], ['L', 0.417], ['F', 0.5], ['L', 0.5], ['H', 0.417], ['M', 0.5], ['F', 0.5],
  ['L', 0.417], ['H', 0.417], ['F', 0.5], ['L', 0.417], ['M', 0.5], ['F', 0.417], ['L', 0.417], ['H', 0.5], ['F', 0.417], ['M', 0.417],
  ['L', 0.5], ['L', 0.5], ['H', 0.5], ['F', 0.417], ['L', 0.5], ['F', 0.5], ['M', 0.5], ['L', 0.5], ['F', 0.5],
]
const ENDS = SHOTS.reduce<number[]>((acc, [, d]) => [...acc, (acc[acc.length - 1] ?? 0) + d], [])
const pad = (n: number) => String(n).padStart(2, '0')

export default function HeroReel() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const filmRef = useRef<HTMLSpanElement>(null)
  const shotRef = useRef<HTMLSpanElement>(null)
  const tcRef = useRef<HTMLSpanElement>(null)

  // After the open has played once, later visits to the homepage in this session skip it.
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.add('rx-seen'), 1800)
    return () => clearTimeout(t)
  }, [])

  // Slate line: name the film the current shot comes from, and run a timecode, straight off the video clock.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    let raf = 0
    let last = -1
    const tick = () => {
      const t = v.currentTime || 0
      let i = ENDS.findIndex((e) => t < e)
      if (i < 0) i = ENDS.length - 1
      if (i !== last && filmRef.current && shotRef.current) {
        last = i
        filmRef.current.textContent = FILM[SHOTS[i][0]]
        shotRef.current.textContent = `${pad(i + 1)}/${SHOTS.length}`
      }
      if (tcRef.current) tcRef.current.textContent = `00:00:${pad(Math.floor(t))}:${pad(Math.floor((t % 1) * 24))}`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="rx-hero relative min-h-[100svh] flex flex-col justify-end overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/reel/poster.jpg?v=2)' }} />
      <video
        ref={videoRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/reel/poster.jpg?v=2"
      >
        <source src="/reel/reel-720.mp4?v=3" type="video/mp4" media="(max-width: 768px)" />
        <source src="/reel/reel-1080.mp4?v=3" type="video/mp4" />
      </video>
      {/* The reel plays clean. Only the top (under the navigation) and the bottom-left corner (under the headline) are shaded. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#080808]/55 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#080808]/90 via-[#080808]/40 to-transparent" />
      <div className="rx-bar rx-bar-t" aria-hidden="true" />
      <div className="rx-bar rx-bar-b" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-8 lg:pb-10 flex items-end justify-between gap-8">
        <div>
          <h1
            className="text-white leading-[0.95] mb-3"
            style={{ fontFamily: 'var(--font-bebas-neue), sans-serif', fontSize: 'clamp(34px, 4.4vw, 64px)' }}
          >
            <span className="rx-line"><span>A boutique AI film studio.</span></span>
          </h1>
          <p className="rx-fade text-[15px] md:text-base text-white/80 mb-6">
            Brand films and commercials for brands across the US and Canada.
          </p>
          <Link href="/work" className="rx-fade rx-btn rx-btn-y">
            <Roll>Watch the films</Roll>
          </Link>
        </div>

        {/* Slate: the film the current shot comes from, and the reel's timecode */}
        <div
          aria-hidden="true"
          className="rx-fade hidden sm:flex flex-col items-end gap-1 font-mono-rx text-[11px] md:text-xs uppercase tracking-[0.08em] text-white/70"
        >
          <span>
            <span ref={filmRef} className="text-[#ebff00]">The Last Resort</span> <span ref={shotRef}>01/29</span>
          </span>
          <span ref={tcRef} className="tabular-nums">00:00:00:00</span>
        </div>
      </div>
    </section>
  )
}
