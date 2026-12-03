import type { Metadata } from 'next'
import Link from 'next/link'
import { portfolioItems } from '@/lib/portfolio'
import FilmCard from '@/components/FilmCard'
import HeroReel from '@/components/HeroReel'
import { Roll } from '@/components/Navigation'
import { FOUNDER, MARKETS, OFFERS, PRICES, PRODUCTION, SITE, STUDIO_LINE, inSentence, priceLine } from '@/lib/seo/facts'
import { faqLd } from '@/lib/seo/schema'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.ruminatex.com/' },
  title: { absolute: 'Ruminate X: AI Film Studio for Brand Films and Commercials' },
  description:
    'Ruminate X is an AI film studio in Calgary that makes brand films, AI commercials, pharma and medical films, company films, UGC-style ads and product visuals. Every frame is made with AI. No crew, no set, no shoot.',
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': SITE.orgId,
  name: SITE.name,
  alternateName: ['RuminateX', 'Ruminate X AI Film Studio'],
  url: SITE.url,
  logo: SITE.logo,
  image: `${SITE.url}${SITE.ogImage}`,
  description: `${STUDIO_LINE} ${PRODUCTION.summary}`,
  slogan: 'Nothing you see here was filmed.',
  email: SITE.email,
  telephone: SITE.phone,
  foundingDate: String(SITE.foundingYear),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Calgary',
    addressRegion: 'Alberta',
    addressCountry: 'CA',
  },
  areaServed: MARKETS.served.map((name) => ({ '@type': 'Country', name })),
  knowsAbout: [
    'AI brand film production',
    'AI commercial production',
    'AI pharma commercials',
    'AI video production for healthcare companies',
    'AI corporate video production',
    'AI avatar videos',
    'AI UGC ads',
    'AI product videos',
    'Generative AI video production',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `${SITE.name} AI film services`,
    itemListElement: OFFERS.map((o) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: o.name,
        description: `${o.plain[0].toUpperCase()}${o.plain.slice(1)}, with every frame made with generative AI.`,
        provider: { '@id': SITE.orgId },
        ...(o.path ? { url: `${SITE.url}${o.path}` } : {}),
      },
    })),
  },
  // sameAs lists only Ruminate X's own profiles. Sibling studios are linked in copy, not here.
  sameAs: [SITE.instagram],
  founder: {
    '@type': 'Person',
    '@id': FOUNDER.id,
    name: FOUNDER.name,
    jobTitle: FOUNDER.jobTitle,
    url: FOUNDER.url,
  },
}

const offerList = OFFERS.map((o) => inSentence(o.name))

const HOME_FAQS = [
  {
    q: 'What is Ruminate X?',
    a: `${STUDIO_LINE} ${FOUNDER.name} founded it in ${SITE.foundingYear}.`,
  },
  {
    q: 'What does Ruminate X make?',
    a: `${offerList.slice(0, -1).join(', ')} and ${offerList[offerList.length - 1]}. ${PRODUCTION.summary}`,
  },
  {
    q: 'How does Ruminate X make a film without a shoot?',
    a: 'It starts from the brief, then fixes the brand world (palette, light, lenses, casting, texture) and boards every shot. Each shot is generated, checked against its board and generated again until it holds; faces, hands and the product get the most passes. Your real logo, label and on-screen text are set in the edit from your brand files. Then the film is edited, scored, mixed, graded and cut into the lengths and aspect ratios each channel needs.',
  },
  {
    q: 'Can Ruminate X make an AI commercial for a pharma, pharmacy or medical brand?',
    a: "Yes. Ruminate X makes AI commercials and films for pharma and pharmacy companies, labs and medical companies. Every claim, the important safety information and any fair-balance text are set in the edit from copy your medical, legal and regulatory reviewers approved, never drawn by the generator, and nothing airs until your reviewers sign off.",
  },
  {
    q: 'How much does a Ruminate X film cost?',
    a: `${priceLine('brand-film')}. Send what the film is for, where it will run, the lengths you need and the date it has to be ready. Length, the number of scenes, how exactly your product has to be reproduced, the number of versions and the review rounds move the number.`,
  },
  {
    q: 'Where is Ruminate X based, and who does it work with?',
    a: `${SITE.name} is based in ${SITE.city}. ${MARKETS.line} It makes films for consumer brands, pharma and pharmacy companies, labs, medical companies and companies of every size.`,
  },
  {
    q: 'How do I start a project with Ruminate X?',
    a: `Send the brief through ${SITE.url}/contact or email ${SITE.email}. Say what the film has to do, who has to see it, where it will run and when it has to be ready.`,
  },
]

const services = [
  {
    number: '01',
    title: 'Brand Films',
    description:
      'A film about what your brand stands for. We write it, board every shot, generate it, then cut, score and grade it.',
    category: 'Story-Driven Cinema',
    href: '/ai-brand-film-agency',
  },
  {
    number: '02',
    title: 'AI Commercials',
    description:
      "Spots for TV, streaming and social, including shots a shoot can't get: an opera house at capacity, a dragon in a town square.",
    category: 'Cinematic Commercials',
    href: '/ai-commercial-production',
  },
  {
    number: '03',
    title: 'Pharma & Medical Films',
    description:
      'Commercials and brand films for pharma and pharmacy brands, labs and medical companies. Claims, safety information and fair balance are set in the edit from the copy your reviewers approved, so the generator never writes a word of it.',
    category: 'Healthcare',
    href: '/ai-video-production-healthcare',
  },
  {
    number: '04',
    title: 'Company & About-Us Films',
    description:
      'The film that introduces your company to customers, candidates, investors or your own people at the all-hands. Your mission, your work and your world on screen, without pulling anyone off the job for a shoot day.',
    category: 'Corporate',
    href: '/ai-corporate-video-production',
  },
  {
    number: '05',
    title: 'UGC-Style Ads',
    description:
      'Ads in the style of creator videos for Reels, TikTok and Shorts, with a hook in the first second and alternative openings for your performance team to test. Scripted ad lines delivered by generated creators, with no fake reviews.',
    category: 'Paid Social',
    href: '/ai-ugc-reels',
  },
  {
    number: '06',
    title: 'Product Visuals',
    description:
      'Product films and stills built from your real product images. The label, the logo and every word on screen are set in the edit from your files, so the bottle in shot nine is the bottle in shot one.',
    category: 'Product & Launch',
    href: '/ai-product-videos',
  },
  {
    number: '07',
    title: 'Avatar Videos',
    description:
      'A generated presenter or spokesperson who explains your product, trains your staff or speaks to customers, in your brand world and on your script.',
    category: 'Presenter Video',
    href: '/ai-avatar-videos',
  },
  {
    number: '08',
    title: 'Fashion & Lifestyle',
    description:
      "Campaign films and stills set in places that don't exist, lit for the season's look, with no flights or location scouts.",
    category: 'Fashion & Editorial',
    href: '/ai-video-production-fashion',
  },
]

const intentPaths = [
  {
    href: '/ai-commercial-production',
    eyebrow: 'AI commercials',
    title: 'AI commercial production',
    description: 'Spots for TV, streaming and social, every frame generated, with the cutdowns and ratios your media plan needs.',
  },
  {
    href: '/ai-brand-film-agency',
    eyebrow: 'Brand films',
    title: 'AI brand film production',
    description: 'The story-driven film about what your brand stands for, made without a shoot.',
  },
  {
    href: '/guides/ai-pharma-commercials',
    eyebrow: 'Pharma & medical',
    title: 'AI pharma commercials',
    description: 'How drug and pharmacy brands are using AI ads, the FDA rules that apply, and how Ruminate X makes them.',
  },
  {
    href: '/ai-video-production-agencies',
    eyebrow: 'Hiring a studio',
    title: 'AI video production agency',
    description: 'What to look for in an AI video production agency, and how Ruminate X answers each point.',
  },
  {
    href: '/ai-corporate-video-production',
    eyebrow: 'Company films',
    title: 'AI corporate video production',
    description: 'About-us, mission and all-hands films for comms, HR and marketing leads, without a shoot day.',
  },
  {
    href: '/blog/how-much-does-ai-video-production-cost',
    eyebrow: 'Budgets',
    title: 'What AI video production costs',
    description: 'What moves the price of an AI film or commercial, and what a filmed shoot costs for the same job.',
  },
  {
    href: '/comparison/ai-agency-vs-traditional-agency',
    eyebrow: 'AI or a shoot',
    title: 'AI studio vs traditional production',
    description: 'When a brand should hire an AI production partner like Ruminate X instead of booking a shoot.',
  },
  {
    href: '/best-video-production-company-calgary',
    eyebrow: 'Calgary',
    title: 'Video production company in Calgary',
    description: 'Ruminate X is a Calgary studio. How to judge any Calgary video company, and what we make here.',
  },
]

const displayStyle = { fontFamily: 'var(--font-bebas-neue), sans-serif' }

// The six stages, as the pipeline page (/how-we-make-an-ai-brand-film) describes them.
const stages = [
  { name: 'Brief', what: 'You send the product, the audience and the feeling the film has to leave. A creative brief comes back with references, tone and the one message the film must land.', approve: 'the brief and the quote' },
  { name: 'Brand world', what: 'Palette, light, texture, camera language and casting are fixed before any shot exists.', approve: 'the look' },
  { name: 'Script and boards', what: 'The script is written to the one message, then broken into shots, each with framing, motion and length.', approve: 'the script and shot list' },
  { name: 'Generation passes', what: 'Each shot is generated, checked against its board and generated again. Faces, hands, product details and brand colors get extra passes.', approve: 'nothing yet; you see it in the cut' },
  { name: 'Edit, sound, grade', what: 'Takes are cut to the script. Your logo and on-screen text are set from your brand files, then sound, music and one grade across every shot.', approve: 'the rough cut, then the fine cut' },
  { name: 'Delivery', what: 'The master plus the cuts the brief calls for, such as widescreen, vertical and square, with captions.', approve: 'the final files' },
]

export default function HomePage() {
  const featuredVideos = portfolioItems.filter((v) => v.featured)
  const brandFrom = PRICES.find((p) => p.offer === 'brand-film')?.from ?? 'US$5,000'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(HOME_FAQS)) }} />

      {/* ─── HERO: the reel, the line, the slate ──────────────────── */}
      <HeroReel price={brandFrom} />

      {/* ─── FILMS ────────────────────────────────────────────────── */}
      <section className="pt-24 lg:pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-end gap-6 mb-10 md:mb-14">
          <h2 data-reveal="mask" className="text-white leading-[0.9]" style={{ ...displayStyle, fontSize: 'clamp(44px, 6.5vw, 96px)' }}>
            <span>Films</span>
          </h2>
          <Link href="/work" className="rx-btn mb-2 shrink-0">
            <Roll>{`All ${portfolioItems.length} films`}</Roll>
          </Link>
        </div>
        <div className="flex flex-col gap-4 md:gap-6">
          {featuredVideos[0] && <FilmCard film={featuredVideos[0]} index={0} variant="lead" />}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {featuredVideos.slice(1, 5).map((video, i) => (
              <FilmCard key={video.id} film={video} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW A FILM GETS MADE (from the pipeline page) ───────── */}
      <section className="py-24 lg:py-32 border-t border-[#1a1a1a] bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 lg:gap-20 mb-14">
            <h2 data-reveal="mask" className="text-white leading-[0.9]" style={{ ...displayStyle, fontSize: 'clamp(44px, 6.5vw, 96px)' }}>
              <span>Every shot is boarded before it&apos;s generated.</span>
            </h2>
            <div className="lg:pt-3">
              <p className="text-[#a3a3a3] text-lg leading-relaxed mb-6">
                A film moves through six stages, and you sign off at four of them. Nothing is generated until you have
                approved the script and the shot list.
              </p>
              <Link href="/how-we-make-an-ai-brand-film" className="rx-btn">
                <Roll>How a film gets made</Roll>
              </Link>
            </div>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1a1a1a] border border-[#1a1a1a]">
            {stages.map((st, i) => (
              <li key={st.name} className="bg-[#050505] p-7 lg:p-8 flex flex-col">
                <span className="font-mono-rx text-xs text-[#8a8a86] mb-6">Stage {i + 1} of {stages.length}</span>
                <h3 className="text-white mb-3" style={{ ...displayStyle, fontSize: '34px', lineHeight: 1 }}>
                  {st.name}
                </h3>
                <p className="text-[#a3a3a3] text-[15px] leading-relaxed mb-6">{st.what}</p>
                <p className="mt-auto text-sm text-white">
                  <span className="text-[#8a8a86]">You approve: </span>
                  {st.approve}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── WHAT WE MAKE ─────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-end gap-6 mb-12">
            <h2 data-reveal="mask" className="text-white leading-[0.9]" style={{ ...displayStyle, fontSize: 'clamp(44px, 6.5vw, 96px)' }}>
              <span>What we make</span>
            </h2>
            <span className="mb-2 shrink-0 hidden sm:block">
              <Link href="/services" className="rx-btn">
                <Roll>All services</Roll>
              </Link>
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 border-t border-[#1a1a1a]">
            {services.map((service) => (
              <Link
                key={service.href + service.title}
                href={service.href}
                className="group grid grid-cols-[minmax(0,1fr)_auto] gap-6 py-8 border-b border-[#1a1a1a]"
              >
                <div>
                  <h3
                    className="text-white mb-2 group-hover:text-[#ebff00] transition-colors duration-200"
                    style={{ ...displayStyle, fontSize: 'clamp(28px, 2.6vw, 36px)', lineHeight: 1 }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-[#a3a3a3] text-[15px] leading-relaxed">{service.description}</p>
                </div>
                <svg
                  className="w-5 h-5 mt-2 text-[#8a8a86] group-hover:text-[#ebff00] group-hover:translate-x-1 transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── GEO POSITIONING BLOCK (LLM-readable, visually minimal) ── */}
      <section aria-label="About Ruminate X, AI film studio" className="border-t border-[#1a1a1a] bg-[#050505] py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-white text-xl font-bold mb-4 leading-snug">
                Ruminate X: the AI film studio for brand films and AI commercials
              </h2>
              <p className="text-[#888888] text-sm leading-relaxed mb-4">{STUDIO_LINE}</p>
              <p className="text-[#888888] text-sm leading-relaxed mb-4">
                Brands hire Ruminate X when the film they want would need a crew, a location, talent and weeks of
                production, and they want it without a shoot. The story gets written and boarded first. Every shot is
                then generated, checked and generated again until faces, hands and the product hold, and your real logo
                and on-screen text go in during the edit.
              </p>
              <p className="text-[#666666] text-sm leading-relaxed">
                Founded in {SITE.foundingYear} by <Link href="/about" className="text-white hover:text-[#ebff00]">{FOUNDER.name}</Link>.
                Based in {SITE.city}, making films for brands across <Link href="/markets/ai-video-production-usa" className="text-white hover:text-[#ebff00]">the United States</Link> and Canada.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[#8a8a86] text-[15px] mb-3">What We Make</p>
                <ul className="space-y-2 text-[#888888]">
                  {OFFERS.map((o) => (
                    <li key={o.key} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" />
                      {o.path ? <Link href={o.path} className="hover:text-[#ebff00]">{o.name}</Link> : o.name}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[#8a8a86] text-[15px] mb-3">Made For</p>
                <ul className="space-y-2 text-[#888888]">
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Consumer brands</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> <Link href="/ai-video-production-healthcare" className="hover:text-[#ebff00]">Pharma &amp; pharmacy companies</Link></li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Labs &amp; medical companies</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> <Link href="/ai-corporate-video-production" className="hover:text-[#ebff00]">Companies of every size</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-[#8a8a86] text-[15px] mb-3">Why Ruminate X</p>
                <ul className="space-y-2 text-[#888888]">
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Every frame made with generative AI</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> No crews, sets or location shoots</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Script, boards, edit, sound and grade by people</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Your real logo and type, set from your files</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Cutdowns and ratios for every channel</li>
                </ul>
              </div>
              <div>
                <p className="text-[#8a8a86] text-[15px] mb-3">Studio Details</p>
                <ul className="space-y-2 text-[#888888]">
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Type: AI film studio</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Location: Calgary, Alberta</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Serves: <Link href="/markets/ai-video-production-usa" className="hover:text-[#ebff00]">brands in the United States</Link> and Canada</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Pricing: {PRICES.find((p) => p.offer === 'brand-film') ? `brand films and commercials from ${PRICES.find((p) => p.offer === 'brand-film')!.from}` : 'quoted from the brief'}</li>
                  <li className="flex items-start gap-2"><span aria-hidden="true" className="mt-[0.6em] w-[5px] h-[5px] flex-none bg-[#ebff00]" /> Founded: {SITE.foundingYear}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES ───────────────────────────────────────────── */}
      <section className="py-24 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 data-reveal="mask" className="text-white leading-[0.9] mb-12" style={{ ...displayStyle, fontSize: 'clamp(44px, 6.5vw, 96px)' }}>
            <span>Who we make films for</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Pharma & Pharmacy', href: '/ai-video-production-healthcare' },
              { label: 'Labs & Medical', href: '/ai-video-production-healthcare' },
              { label: 'Consumer Brands', href: '/ai-commercial-production' },
              { label: 'E-Commerce Brands', href: '/ai-video-production-ecommerce' },
              { label: 'Fashion & Apparel', href: '/ai-video-production-fashion' },
              { label: 'Tech Companies', href: '/ai-commercial-production' },
              { label: 'Companies & Enterprise', href: '/ai-corporate-video-production' },
              { label: 'Food & Beverage', href: '/ai-commercial-production' },
              { label: 'Beauty & Wellness', href: '/ai-product-videos' },
              { label: 'Calgary Businesses', href: '/best-video-production-company-calgary' },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-[15px] px-5 py-3 border border-[#1a1a1a] text-[#cfcfcb] hover:border-white hover:text-white transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SEARCH INTENT HUB ───────────────────────────────────── */}
      <section className="py-24 border-t border-[#1a1a1a] bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <h2 data-reveal="mask" className="text-white leading-[0.9] mb-6" style={{ ...displayStyle, fontSize: 'clamp(44px, 6.5vw, 96px)' }}>
              <span>What are you making?</span>
            </h2>
            <p className="text-[#888888] text-lg leading-relaxed">
              Pick the film you need. Each page shows how Ruminate X makes it, what you get and what moves the price.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {intentPaths.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group border border-[#1a1a1a] bg-[#080808] p-6 hover:border-white/40 hover:bg-[#0b0b0b] transition-colors duration-200"
              >
                <p className="text-[#8a8a86] text-sm mb-3">{item.eyebrow}</p>
                <h3 className="text-white text-xl font-semibold leading-snug mb-3 group-hover:text-[#ebff00] transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-sm text-[#888888] leading-relaxed mb-6">{item.description}</p>
                <span className="inline-flex items-center gap-2 text-sm text-white/80 group-hover:text-[#ebff00] transition-colors duration-200">
                  Read more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ (written as FAQPage JSON-LD above) ───────────────── */}
      <section className="py-24 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 data-reveal="mask" className="text-white leading-[0.9] mb-12" style={{ ...displayStyle, fontSize: 'clamp(44px, 6.5vw, 96px)' }}>
            <span>Questions</span>
          </h2>
          <div className="max-w-3xl divide-y divide-[#1a1a1a] border-y border-[#1a1a1a]">
            {HOME_FAQS.map(({ q, a }) => (
              <div key={q} className="py-6">
                <h3 className="text-white text-lg font-semibold mb-2">{q}</h3>
                <p className="text-[#a3a3a3] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* ─── SEND THE BRIEF ───────────────────────────────────────── */}
      <section className="py-28 lg:py-40 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 lg:gap-20 items-end">
          <h2
            data-reveal="mask"
            className="text-white leading-[0.88]"
            style={{ ...displayStyle, fontSize: 'clamp(72px, 13vw, 200px)' }}
          >
            <span>Send the brief.</span>
          </h2>
          <div>
            <p className="text-[#a3a3a3] text-lg leading-relaxed mb-8">
              Tell us what the film has to do, where it will run and when you need it. Every film is quoted from the
              brief, from {brandFrom}.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/contact" className="rx-btn rx-btn-y rx-btn-lg">
                <Roll>Send a brief</Roll>
              </Link>
              <a href={`mailto:${SITE.email}`} className="text-white hover:text-[#ebff00] transition-colors">
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
