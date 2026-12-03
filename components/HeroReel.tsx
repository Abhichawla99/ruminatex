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

export default function HeroReel({ price }: { price: string }) {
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
      <div className="rx-grain" aria-hidden="true" />
      {/* Shade so the type reads over any shot: heavier at left and bottom, where it sits */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/45 to-[#080808]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/30 to-[#080808]/40" />
      <div className="rx-bar rx-bar-t" aria-hidden="true" />
      <div className="rx-bar rx-bar-b" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-36 pb-8">
        <h1
          className="text-white leading-[0.9] mb-7 max-w-5xl"
          style={{ fontFamily: 'var(--font-bebas-neue), sans-serif', fontSize: 'clamp(46px, 12.6vw, 168px)' }}
        >
          <span className="rx-line"><span>Nothing you see</span></span>
          <span className="rx-line"><span>here was filmed.</span></span>
        </h1>
        <p className="rx-fade text-[17px] md:text-xl text-[#d4d4cf] max-w-xl leading-relaxed mb-9">
          Ruminate X makes brand films and commercials with generative AI, for brands across the US and Canada. People
          write, board, cut, score and grade every one. From {price}.
        </p>
        <div className="rx-fade flex flex-wrap gap-3 mb-14 md:mb-20">
          <Link href="/work" className="rx-btn rx-btn-y rx-btn-lg">
            <Roll>Watch the films</Roll>
          </Link>
          <Link href="/contact" className="rx-btn rx-btn-lg">
            <Roll>Send a brief</Roll>
          </Link>
        </div>

        {/* Slate line */}
        <div
          aria-hidden="true"
          className="rx-fade font-mono-rx flex justify-between gap-4 border-t border-white/20 pt-3 text-[11px] md:text-xs uppercase tracking-[0.08em] text-[#d9d9d4]"
        >
          <span>
            Now <span ref={filmRef} className="text-[#ebff00]">The Last Resort</span> <span ref={shotRef}>01/29</span>
          </span>
          <span className="hidden sm:inline">Reel, 2026</span>
          <span ref={tcRef} className="tabular-nums">00:00:00:00</span>
        </div>
      </div>
    </section>
  )
}
