import type { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from './ContactForm'
import PageHero from '@/components/PageHero'
import { OFFERS, PRICES, SITE } from '@/lib/seo/facts'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.ruminatex.com/contact' },
  title: 'Brief Ruminate X: Start an AI Film or Commercial',
  description:
    'Brief Ruminate X, the AI film studio in Calgary, on a brand film, AI commercial, pharma or medical film, company film, UGC-style ad or product film. Tell us what it has to do, where it runs and when.',
}

const displayStyle = { fontFamily: 'var(--font-bebas-neue), sans-serif' }
const brandFrom = PRICES.find((p) => p.offer === 'brand-film')?.from ?? 'US$5,000'

export default function ContactPage() {
  return (
    <>
      <PageHero
        lines={['Send the brief.']}
        dek={
          <p>
            Say what the film has to do, who has to see it, where it will run and when it has to be ready. Every film is
            quoted from the brief, from {brandFrom}.
          </p>
        }
      />

      {/* Form + Info */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h3 className="text-[#8a8a86] text-[15px] mb-4">Or email us</h3>
              <a
                href={`mailto:${SITE.email}`}
                style={{ ...displayStyle, fontSize: '28px' }}
                className="text-white hover:text-[#ebff00] transition-colors block"
              >
                {SITE.email}
              </a>
              <a
                href="tel:+15878049266"
                style={{ ...displayStyle, fontSize: '22px' }}
                className="text-[#888888] hover:text-[#ebff00] transition-colors block mt-2"
              >
                +1 (587) 804-9266
              </a>
            </div>

            <div className="border-t border-[#1a1a1a] pt-10">
              <h3 className="text-[#8a8a86] text-[15px] mb-4">Studio</h3>
              <p className="text-[#cfcfcb]">Calgary, Alberta, Canada</p>
              <p className="text-[#a3a3a3] mt-1">Films for brands across the US and Canada</p>
            </div>

            <div className="border-t border-[#1a1a1a] pt-10">
              <h3 className="text-[#8a8a86] text-[15px] mb-4">What we make</h3>
              <ul className="space-y-2">
                {OFFERS.map((o) => (
                  <li key={o.key}>
                    <Link href={o.path ?? '/services'} className="text-[#cfcfcb] hover:text-white transition-colors">
                      {o.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#1a1a1a] pt-10">
              <h3 className="text-[#8a8a86] text-[15px] mb-4">What happens next</h3>
              <p className="text-[#a3a3a3] leading-relaxed">
                We set up a call. After it, a creative brief comes back with references, tone and the one message the
                film has to land, along with the quote. Nothing is generated until you approve the script and shot list.{' '}
                <Link href="/how-we-make-an-ai-brand-film" className="text-white underline decoration-[#ebff00] underline-offset-4 hover:text-[#ebff00]">
                  How a film gets made
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
