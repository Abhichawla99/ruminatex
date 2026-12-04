import type { Metadata } from 'next'
import { Bebas_Neue, Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import MotionLayer from '@/components/MotionLayer'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// Mono only for film-tool details: the slate line, runtimes, timecode.
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ruminatex.com'),
  title: {
    default: 'Ruminate X: AI Film Studio for Brand Films and Commercials',
    template: '%s | Ruminate X',
  },
  description:
    'Ruminate X is a boutique AI film studio in Calgary that makes brand films and AI commercials for consumer brands, pharma and pharmacy companies, labs and medical companies. People write, board, cut and grade each film; every frame is made with AI.',
  keywords: [
    'AI film studio',
    'AI video production agency',
    'AI commercial production',
    'AI brand film production',
    'AI pharma commercials',
    'AI corporate video production',
    'AI UGC ads',
    'AI product videos',
  ],
  authors: [{ name: 'Ruminate X' }],
  creator: 'Ruminate X',
  icons: {
    icon: '/favicon.svg',
  },
  other: {
    'theme-color': '#080808',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.ruminatex.com',
    siteName: 'Ruminate X',
    title: 'Ruminate X: AI Film Studio for Brand Films and Commercials',
    description:
      'A boutique AI film studio making brand films and commercials for consumer brands, pharma, labs and medical companies. Every frame is made with AI.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ruminate X, boutique AI film studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ruminate X: AI Film Studio for Brand Films and Commercials',
    description:
      'A boutique AI film studio making brand films and commercials for consumer brands, pharma, labs and medical companies. Every frame is made with AI.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bebasNeue.variable} ${inter.variable} ${mono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <meta name="theme-color" content="#080808" />
        {/* Before first paint: mark that JS runs (enables scroll reveals) and skip the hero open after the first page of a visit. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('rx-js');try{if(sessionStorage.getItem('rx-v'))d.classList.add('rx-seen');sessionStorage.setItem('rx-v','1')}catch(e){}})()",
          }}
        />
      </head>
      <body className="bg-[#080808] text-white antialiased" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <MotionLayer />
        <Analytics />
      </body>
    </html>
  )
}
