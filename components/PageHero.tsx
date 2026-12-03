import type { ReactNode } from 'react'

/**
 * Header for the custom pages (work, about, contact): a quiet label, a Bebas title whose lines rise
 * out of their masks (same open as the homepage), and a dek. Guide pages use GuideHero instead.
 */
export default function PageHero({ label, lines, dek, children }: { label?: string; lines: string[]; dek?: ReactNode; children?: ReactNode }) {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-36 md:pt-44 pb-14 md:pb-20">
      {label && <p className="text-[#8a8a86] text-[15px] mb-5">{label}</p>}
      <h1
        className="text-white leading-[0.9] mb-8 max-w-6xl"
        style={{ fontFamily: 'var(--font-bebas-neue), sans-serif', fontSize: 'clamp(56px, 11vw, 168px)' }}
      >
        {lines.map((l) => (
          <span key={l} className="rx-line">
            <span>{l}</span>
          </span>
        ))}
      </h1>
      {dek && <div className="rx-fade text-lg md:text-xl text-[#a3a3a3] max-w-2xl leading-relaxed [&_a]:text-white [&_a]:underline [&_a]:decoration-[#ebff00] [&_a]:underline-offset-4 [&_a:hover]:text-[#ebff00]">{dek}</div>}
      {children}
    </section>
  )
}
