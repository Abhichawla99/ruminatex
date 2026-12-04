'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

interface FilmPlayerProps {
  /** The self-hosted film file. */
  src: string
  poster?: string
  title: string
  /** Start playing as soon as it mounts (the popup does; a film embedded in a page waits for a click). */
  autoPlay?: boolean
  /** Reports the film's real width / height once known, so the frame around it can match. */
  onAspect?: (ratio: number) => void
}

/**
 * The site's own film player: the film, a progress line, time, sound and full screen.
 * Fills its parent, which sets the size and aspect ratio.
 */
export default function FilmPlayer({ src, poster, title, autoPlay = true, onAspect }: FilmPlayerProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scrubbing = useRef(false)

  const [started, setStarted] = useState(autoPlay)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [controls, setControls] = useState(true)

  /** Show the controls, then hide them again after a pause in pointer movement while the film plays. */
  const wake = useCallback(() => {
    setControls(true)
    if (idleTimer.current) clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => {
      const v = videoRef.current
      if (v && !v.paused && !scrubbing.current) setControls(false)
    }, 2200)
  }, [])

  /** Start the film. Browsers that refuse sound without a direct tap get it muted, with the sound button lit to turn it on. */
  const startPlayback = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.play().catch(() => {
      v.muted = true
      v.play().catch(() => {})
    })
  }, [])

  const play = useCallback(() => {
    setStarted(true)
    startPlayback()
  }, [startPlayback])

  const toggle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) play()
    else v.pause()
    wake()
  }, [play, wake])

  const toggleMute = useCallback(() => {
    const v = videoRef.current
    if (v) v.muted = !v.muted
    wake()
  }, [wake])

  const toggleFullscreen = useCallback(() => {
    const wrap = wrapRef.current
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!wrap || !v) return
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else if (wrap.requestFullscreen) wrap.requestFullscreen().catch(() => {})
    else v.webkitEnterFullscreen?.() // iPhone Safari: only the video itself can go full screen
    wake()
  }, [wake])

  const seekBy = useCallback(
    (delta: number) => {
      const v = videoRef.current
      if (!v || !Number.isFinite(v.duration)) return
      v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + delta))
      wake()
    },
    [wake],
  )

  const seekToPointer = useCallback((clientX: number) => {
    const v = videoRef.current
    const track = trackRef.current
    if (!v || !track || !Number.isFinite(v.duration)) return
    const box = track.getBoundingClientRect()
    const at = Math.min(1, Math.max(0, (clientX - box.left) / box.width))
    v.currentTime = at * v.duration
    setTime(v.currentTime)
  }, [])

  useEffect(() => {
    if (autoPlay) startPlayback()
    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current)
    }
  }, [autoPlay, startPlayback])

  // Keys: space or K plays and pauses, arrows skip five seconds, M is sound, F is full screen.
  useEffect(() => {
    if (!started) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === ' ' || key === 'k') toggle()
      else if (key === 'arrowright') seekBy(5)
      else if (key === 'arrowleft') seekBy(-5)
      else if (key === 'm') toggleMute()
      else if (key === 'f') toggleFullscreen()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [started, toggle, seekBy, toggleMute, toggleFullscreen])

  const progress = duration ? Math.min(100, (time / duration) * 100) : 0
  const showControls = started && (controls || !playing)
  const iconButton =
    'w-9 h-9 flex items-center justify-center text-white/85 hover:text-[#ebff00] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#ebff00]'

  return (
    <div
      ref={wrapRef}
      className={`group/player relative w-full h-full bg-black overflow-hidden select-none ${showControls ? '' : 'cursor-none'}`}
      onPointerMove={wake}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload={autoPlay ? 'auto' : 'none'}
        aria-label={title}
        className="absolute inset-0 w-full h-full object-contain"
        // A tap while the controls are hidden (touch screens, where no pointer movement comes first) only brings them back.
        onClick={() => (showControls ? toggle() : wake())}
        onDoubleClick={toggleFullscreen}
        onPlay={() => {
          setPlaying(true)
          wake()
        }}
        onPause={() => {
          setPlaying(false)
          setControls(true)
        }}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onTimeUpdate={(e) => {
          if (!scrubbing.current) setTime(e.currentTarget.currentTime)
        }}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget
          setDuration(v.duration)
          if (v.videoWidth && v.videoHeight) onAspect?.(v.videoWidth / v.videoHeight)
        }}
      />

      {/* Paused, or not started yet: one play mark in the middle */}
      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={`Play ${title}`}
          className="absolute inset-0 m-auto w-16 h-16 bg-[#ebff00] text-[#080808] flex items-center justify-center transition-transform duration-200 hover:scale-105 outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 4v16l14-8z" />
          </svg>
        </button>
      )}

      {/* Controls: fade out while the film plays and the pointer is still */}
      <div
        className={`absolute inset-x-0 bottom-0 pt-16 bg-gradient-to-t from-black/75 to-transparent transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 px-3 pb-2 md:px-4 md:pb-3">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className={iconButton}>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M6 4v16l14-8z" />}
            </svg>
          </button>

          <span className="font-mono-rx text-[11px] text-white/80 tabular-nums tracking-normal shrink-0">
            {fmt(time)} / {fmt(duration)}
          </span>

          {/* Progress line: click or drag to move through the film */}
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Position in the film"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(time)}
            aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
            className="group/track relative flex-1 h-9 flex items-center cursor-pointer touch-none outline-none focus-visible:ring-2 focus-visible:ring-[#ebff00]"
            onPointerDown={(e) => {
              scrubbing.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              seekToPointer(e.clientX)
            }}
            onPointerMove={(e) => {
              if (scrubbing.current) seekToPointer(e.clientX)
            }}
            onPointerUp={() => {
              scrubbing.current = false
              wake()
            }}
            onPointerCancel={() => {
              scrubbing.current = false
            }}
          >
            <div className="relative w-full h-[3px] bg-white/25 transition-[height] duration-150 group-hover/track:h-[5px]">
              <div className="absolute inset-y-0 left-0 bg-[#ebff00]" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <button type="button" onClick={toggleMute} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} className={`${iconButton} ${muted ? 'text-[#ebff00]' : ''}`}>
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
              {muted ? <path strokeLinecap="round" d="M16.5 9.5l5 5m0-5l-5 5" /> : <path strokeLinecap="round" d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" />}
            </svg>
          </button>

          <button type="button" onClick={toggleFullscreen} aria-label="Full screen" className={iconButton}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
