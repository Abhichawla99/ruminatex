import type { Metadata } from 'next'
import Link from 'next/link'
import { portfolioItems } from '@/lib/portfolio'
import FilmCard from '@/components/FilmCard'
import { PRODUCTION } from '@/lib/seo/facts'
import { videoLd } from '@/lib/seo/schema'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.ruminatex.com/work' },
  title: 'Work: AI Brand Films and AI Commercials',
  description:
    'Films by Ruminate X, the AI film studio in Calgary: brand films, commercials and social films with every frame made by AI. Spec and original work is labelled.',
  openGraph: {
    title: 'Work: AI Brand Films and AI Commercials | Ruminate X',
    description: 'Brand films and AI commercials by Ruminate X, every frame made with AI.',
  },
}

const displayStyle = { fontFamily: 'var(--font-bebas-neue), sans-serif' }

export default function WorkPage() {
  const ld = portfolioItems.map(videoLd).filter((v) => v !== null)
  return (
    <>
      {ld.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      {/* Hero */}
      <section className="pt-40 pb-16 max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-[#ebff00] text-xs uppercase tracking-[0.3em] mb-4">The Reel</p>
        <h1
          style={{ ...displayStyle, fontSize: 'clamp(60px, 12vw, 150px)' }}
          className="text-white leading-none mb-6"
        >
          THE<br />FILMS.
        </h1>
        <p className="text-[#888888] text-lg max-w-xl">
          Every frame earned. {PRODUCTION.summary} Spec and original films are marked as spec or original.
        </p>
      </section>

      {/* Films, best first */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        {portfolioItems[0] && <FilmCard film={portfolioItems[0]} index={0} variant="lead" />}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14 mt-14">
          {portfolioItems.slice(1).map((video, i) => (
            <FilmCard key={video.id} film={video} index={i + 1} showDescription />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#1a1a1a] py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 style={{ ...displayStyle, fontSize: 'clamp(40px, 6vw, 80px)' }} className="text-white leading-none mb-6">
            READY TO MAKE<br />
            <span style={{ color: '#ebff00' }}>YOUR FILM?</span>
          </h2>
          <p className="text-[#888888] mb-8">
            Tell us the scene in your head, the one your brand has been trying to tell. We start with story. Always.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#ebff00] text-[#080808] font-bold text-sm uppercase tracking-[0.2em] px-8 py-4 hover:bg-white transition-colors"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  )
}
