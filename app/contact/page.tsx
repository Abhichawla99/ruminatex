import type { Metadata } from 'next'
import BriefForm from '@/components/BriefForm'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.ruminatex.com/contact' },
  title: 'Brief Ruminate X: Start an AI Film or Commercial',
  description:
    'Brief Ruminate X, the AI film studio in Calgary, on a brand film, AI commercial, pharma or medical film, company film, UGC-style ad or product film. Tell us what it has to do, where it runs and when.',
}

const displayStyle = { fontFamily: 'var(--font-bebas-neue), sans-serif' }

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-16 max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-[#ebff00] text-xs uppercase tracking-[0.3em] mb-4">Bring Us the Scene</p>
        <h1
          style={{ ...displayStyle, fontSize: 'clamp(60px, 12vw, 150px)' }}
          className="text-white leading-none mb-6"
        >
          LET&apos;S MAKE<br />YOUR FILM.
        </h1>
        <p className="text-[#888888] text-lg max-w-xl">
          Tell us the scene in your head, the one that&apos;s never been put on screen. The shot you thought was impossible. We start there.
        </p>
      </section>

      {/* Form + Info */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <BriefForm />
          </div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#ebff00] mb-4">Direct Contact</h3>
              <a
                href="mailto:abhi@paperkites.co"
                style={{ ...displayStyle, fontSize: '28px' }}
                className="text-white hover:text-[#ebff00] transition-colors block"
              >
                abhi@paperkites.co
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
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#ebff00] mb-4">Studio</h3>
              <p className="text-[#888888] text-sm">Calgary, Alberta, Canada</p>
              <p className="text-[#888888] text-sm mt-1">Films for brands across the US and Canada</p>
            </div>

            <div className="border-t border-[#1a1a1a] pt-10">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#ebff00] mb-4">Films We Make</h3>
              <div className="space-y-2 text-sm text-[#888888]">
                <p>Brand Films & Founder Stories</p>
                <p>AI Commercials & Campaign Films</p>
                <p>Fashion & Luxury Editorials</p>
                <p>Product Launch Films</p>
                <p>Social Content: Story-First</p>
              </div>
            </div>

            <div className="border border-[#1a1a1a] p-6">
              <p style={{ ...displayStyle, fontSize: '32px', color: '#ebff00' }}>THE BRIEF<br />STARTS HERE.</p>
              <p className="text-sm text-[#888888] mt-2">
                Tell us what the film has to do, where it will run and when you need it. We come back with a creative brief and a quote.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
