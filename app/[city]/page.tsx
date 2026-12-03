import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { locations } from '@/lib/locations'
import PageHero from '@/components/PageHero'
import { GuideCta } from '@/components/guide/Guide'
import { OFFERS, PRICES, PRODUCTION, SITE } from '@/lib/seo/facts'

type Props = {
  params: Promise<{ city: string }>
}

export async function generateStaticParams() {
  return locations.map((loc) => ({ city: loc.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params
  const location = locations.find((l) => l.slug === city)
  if (!location) return {}

  return {
    // One template for cities where Ruminate X has no office reads as doorway pages to Google; out of the index (Abhi, 2026-10-28).
    robots: { index: false, follow: true },
    alternates: { canonical: `https://www.ruminatex.com/${location.slug}` },
    title: `AI Video Production ${location.city} | Cinematic Brand Films`,
    description: `Ruminate X delivers AI-powered cinematic brand films and commercial production for brands in ${location.city}. ${location.description}`,
    keywords: location.keywords,
    openGraph: {
      title: `AI Video Production ${location.city} | Ruminate X`,
      description: `Brand films and AI commercials for ${location.city} brands, every frame made with AI.`,
    },
  }
}

const displayStyle = { fontFamily: 'var(--font-bebas-neue), sans-serif' }
const brandFrom = PRICES.find((p) => p.offer === 'brand-film')?.from ?? 'US$5,000'
const h2Style = { ...displayStyle, fontSize: 'clamp(40px, 6vw, 84px)' }

export default async function CityPage({ params }: Props) {
  const { city } = await params
  const location = locations.find((l) => l.slug === city)
  if (!location) notFound()

  const citySchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `AI Video Production ${location.city}`,
    provider: {
      '@type': 'Organization',
      name: 'Ruminate X',
      url: 'https://www.ruminatex.com',
    },
    serviceType: 'AI Video Production',
    description: `AI-powered cinematic brand video production serving ${location.city} brands.`,
    areaServed: {
      '@type': 'City',
      name: location.city,
      containedInPlace: {
        '@type': 'Country',
        name: location.country,
      },
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(citySchema) }}
      />

      <PageHero
        label={`For brands in ${location.city}, ${location.country}`}
        lines={['AI video production', location.city]}
        dek={<p>{location.description}</p>}
      />

      {/* How it works from Calgary */}
      <section className="border-t border-[#1a1a1a] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 data-reveal="mask" style={h2Style} className="text-white leading-[0.9] mb-8">
              <span>{`Films for ${location.city} brands`}</span>
            </h2>
            <p className="text-[#a3a3a3] text-lg leading-relaxed mb-6">{location.marketContext}</p>
            <p className="text-[#a3a3a3] text-lg leading-relaxed">
              {SITE.name} is based in Calgary. Nothing is filmed, so a brand in {location.city} works with the studio the
              same way a brand next door does.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-px bg-[#1a1a1a] border border-[#1a1a1a] self-start">
            {[
              { title: 'Nothing is filmed', desc: PRODUCTION.summary },
              { title: 'Online, brief to delivery', desc: 'The brief, the boards and every review round happen online, and the finished film is delivered in every cut you need.' },
              { title: 'Quoted from the brief', desc: `Films start at ${brandFrom}. Length, scenes, versions and review rounds move the number.` },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-[#080808] p-8">
                <h3 style={{ ...displayStyle, fontSize: '30px', lineHeight: 1 }} className="text-white mb-3">
                  {title}
                </h3>
                <p className="text-[#a3a3a3] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="border-t border-[#1a1a1a] py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 data-reveal="mask" style={h2Style} className="text-white leading-[0.9] mb-12">
            <span>{`Industries we make films for in ${location.city}`}</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            {location.industries.map((industry) => (
              <span key={industry} className="text-[15px] px-5 py-3 border border-[#1a1a1a] text-[#cfcfcb]">
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What we make */}
      <section className="border-t border-[#1a1a1a] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 data-reveal="mask" style={h2Style} className="text-white leading-[0.9] mb-12">
            <span>What we make</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 border-t border-[#1a1a1a]">
            {OFFERS.map((o) => (
              <Link key={o.key} href={o.path ?? '/services'} className="group grid grid-cols-[minmax(0,1fr)_auto] gap-6 py-7 border-b border-[#1a1a1a]">
                <div>
                  <h3 style={{ ...displayStyle, fontSize: '30px', lineHeight: 1 }} className="text-white mb-2 group-hover:text-[#ebff00] transition-colors duration-200">
                    {o.name}
                  </h3>
                  <p className="text-[#a3a3a3] text-[15px] leading-relaxed">{o.plain[0].toUpperCase() + o.plain.slice(1)}.</p>
                </div>
                <svg className="w-5 h-5 mt-1 text-[#8a8a86] group-hover:text-[#ebff00] group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            ))}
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
