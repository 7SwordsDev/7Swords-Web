import type { Metadata } from 'next'

const baseUrl = 'https://7swords.studio'

export function buildMetadata(
  title: string,
  description: string,
  image?: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: baseUrl,
      siteName: '7Swords Studio',
      images: [
        {
          url: image ?? '/og-image.svg',
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image ?? '/og-image.svg'],
    },
    robots: { index: true, follow: true },
    alternates: { canonical: baseUrl },
  }
}
