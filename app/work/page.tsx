import type { Metadata } from 'next'
import { portfolioItems } from '@/lib/portfolio'
import FilmCard from '@/components/FilmCard'
import { PRICES, PRODUCTION } from '@/lib/seo/facts'
import PageHero from '@/components/PageHero'
import { GuideCta } from '@/components/guide/Guide'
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

const brandFrom = PRICES.find((p) => p.offer === 'brand-film')?.from ?? 'US$5,000'

export default function WorkPage() {
  const ld = portfolioItems.map(videoLd).filter((v) => v !== null)
  return (
    <>
      {ld.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      <PageHero
        label={`${portfolioItems.length} films, best first`}
        lines={['The films.']}
        dek={<p>{PRODUCTION.summary} Spec and original films are labeled as spec or original.</p>}
      />

      {/* Films, best first */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        {portfolioItems[0] && <FilmCard film={portfolioItems[0]} index={0} variant="lead" />}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14 mt-14">
          {portfolioItems.slice(1).map((video, i) => (
            <FilmCard key={video.id} film={video} index={i + 1} showDescription />
          ))}
        </div>
      </section>

      <GuideCta
        title="Send the brief."
        body={`Tell us what the film has to do, where it will run and when you need it. Every film is quoted from the brief, from ${brandFrom}.`}
      />
    </>
  )
}
