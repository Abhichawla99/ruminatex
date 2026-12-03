import type { Metadata } from 'next'
import Link from 'next/link'
import { FOUNDER, MARKETS, OFFERS, PRICES, PRODUCTION, RELATED, SITE, STUDIO_LINE } from '@/lib/seo/facts'
import PageHero from '@/components/PageHero'
import { GuideCta } from '@/components/guide/Guide'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.ruminatex.com/about' },
  title: 'About Ruminate X: AI Film Studio in Calgary',
  description:
    'Ruminate X is an AI film studio in Calgary, founded in 2024 by Abhi Chawla. It makes brand films and AI commercials for consumer brands, pharma and pharmacy companies, labs and medical companies, with every frame made by AI.',
  keywords: [
    'Ruminate X',
    'AI film studio Calgary',
    'AI video production Canada',
    'AI brand film studio',
    'AI commercial production company Canada',
  ],
}

const displayStyle = { fontFamily: 'var(--font-bebas-neue), sans-serif' }

const founderSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': FOUNDER.id,
  name: FOUNDER.name,
  jobTitle: FOUNDER.jobTitle,
  url: FOUNDER.url,
  worksFor: { '@id': SITE.orgId },
}

// How every film is made, from the pipeline page and the FAQ. Facts, not slogans.
const rules = [
  {
    title: 'Boarded before generated',
    body: 'The script is written to one message and broken into shots, each with framing, motion and length. Nothing is generated until you approve the script and shot list.',
  },
  {
    title: 'People on every film',
    body: 'Every frame is made with generative AI. The script, the boards, the edit, the sound and the grade are done by people.',
  },
  {
    title: 'Your brand from your files',
    body: 'Your real logo, product and on-screen text are set in the edit from your brand files, never drawn by the generator. Pharma claims and safety text come from copy your reviewers approved.',
  },
  {
    title: 'Every cut you need',
    body: 'The master plus the cutdowns and aspect ratios each channel needs, such as widescreen, vertical and square, with captions.',
  },
]

const brandFrom = PRICES.find((p) => p.offer === 'brand-film')?.from ?? 'US$5,000'
const linkClass = 'text-white underline decoration-[#ebff00] underline-offset-4 hover:text-[#ebff00]'
const h2Style = { ...displayStyle, fontSize: 'clamp(40px, 6vw, 84px)' }

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        lines={['An AI film studio', 'in Calgary.']}
        dek={
          <p>
            {FOUNDER.name} founded {SITE.name} in {SITE.foundingYear}. It makes brand films and commercials for brands across the
            US and Canada, from {brandFrom}. {PRODUCTION.summary}
          </p>
        }
      />

      {/* The studio */}
      <section className="border-t border-[#1a1a1a] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <h2 data-reveal="mask" style={h2Style} className="text-white leading-[0.9]">
            <span>What we do</span>
          </h2>
          <div className="space-y-6 text-[#a3a3a3] text-lg leading-relaxed">
            <p>{STUDIO_LINE}</p>
            <p>
              Brands come to us when the film they want would need a crew, a location, talent and weeks of production,
              and they want it without a shoot. See{' '}
              <Link href="/how-we-make-an-ai-brand-film" className={linkClass}>how a film gets made</Link> and{' '}
              <Link href="/work" className={linkClass}>the films</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-t border-[#1a1a1a] py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 data-reveal="mask" style={h2Style} className="text-white leading-[0.9] mb-12">
            <span>How every film is made</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1a1a1a] border border-[#1a1a1a]">
            {rules.map((r) => (
              <div key={r.title} className="bg-[#050505] p-8 lg:p-10">
                <h3 className="text-white mb-3" style={{ ...displayStyle, fontSize: '34px', lineHeight: 1 }}>
                  {r.title}
                </h3>
                <p className="text-[#a3a3a3] leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="border-t border-[#1a1a1a] py-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <p className="text-[#8a8a86] text-[15px] mb-4">Founder</p>
            <h2 data-reveal="mask" style={h2Style} className="text-white leading-[0.9]">
              <span>{FOUNDER.name}</span>
            </h2>
          </div>
          <div className="space-y-6 text-[#a3a3a3] text-lg leading-relaxed">
            <p>
              {FOUNDER.name} founded {SITE.name} in {SITE.city} in {SITE.foundingYear}, and writes the studio&apos;s guides on
              how AI brand films and commercials get made.
            </p>
            <p>
              The same creative group runs{' '}
              {RELATED.map((r, i) => (
                <span key={r.name}>
                  {i > 0 && ' and '}
                  <a href={r.url} className={linkClass} rel="noopener">{r.name}</a>, {r.role}
                </span>
              ))}
              . To talk about a film, email <a href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email}</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Where we work */}
      <section className="border-t border-[#1a1a1a] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <h2 data-reveal="mask" style={h2Style} className="text-white leading-[0.9] mb-8">
              <span>Made in Calgary, for the US and Canada</span>
            </h2>
            <p className="text-[#a3a3a3] text-lg leading-relaxed">{MARKETS.line}</p>
          </div>
          <div>
            <p className="text-[#8a8a86] text-[15px] mb-4">What we make</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#1a1a1a] border border-[#1a1a1a]">
              {OFFERS.map((o) => (
                <Link
                  key={o.key}
                  href={o.path ?? '/services'}
                  className="group flex items-center justify-between gap-4 bg-[#080808] px-6 py-5 text-[15px] text-[#cfcfcb] hover:text-white transition-colors duration-200"
                >
                  {o.name}
                  <span aria-hidden="true" className="w-[5px] h-[5px] bg-[#ebff00] scale-0 group-hover:scale-100 transition-transform duration-300" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GuideCta
        title="Send the brief."
        body={`Tell us what the film has to do, where it will run and when you need it. Every film is quoted from the brief, from ${brandFrom}.`}
      />
    </>
  )
}
