import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: '7Swords Studio — Premium 2D Art Outsourcing',
    template: '%s | 7Swords Studio',
  },
  description:
    'Professional 2D art outsourcing studio specializing in character design, environment art, concept art, illustration, and more for game studios and publishers.',
  keywords: [
    '2D art outsourcing',
    'game art studio',
    'character design',
    'concept art',
    'environment art',
    'illustration',
    'game art outsourcing',
  ],
  authors: [{ name: '7Swords Studio' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://7swords.studio',
    siteName: '7Swords Studio',
    title: '7Swords Studio — Premium 2D Art Outsourcing',
    description:
      'Professional 2D art outsourcing studio for game studios and publishers.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: '7Swords Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '7Swords Studio — Premium 2D Art Outsourcing',
    description:
      'Professional 2D art outsourcing studio for game studios and publishers.',
    images: ['/og-image.svg'],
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

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '7Swords Studio',
  url: 'https://7swords.studio',
  logo: 'https://7swords.studio/logo.svg',
  description: 'Professional 2D art outsourcing studio for game studios and publishers.',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@7swords.studio',
    contactType: 'customer service',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="preload" href="/videos/Video_intro.mp4" as="video" type="video/mp4" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="bg-background text-text antialiased">
        {children}
      </body>
    </html>
  )
}
