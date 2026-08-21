// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import Script from 'next/script'

const geist = Geist({
  subsets: ['latin'],
})

export const viewport: Viewport = {
  themeColor: '#143D8D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://bforbest.com'),
  title: {
    default: 'B FOR BEST GLOBAL VENTURE | Telecommunication & Technology Solutions',
    template: '%s | B FOR BEST GLOBAL VENTURE',
  },
  description: 'Professional telecommunication, CCTV security systems, networking, DSTV installations, computer hardware & software solutions, PABX intercom systems, electrical appliances, repairs, and maintenance in Ilorin, Kwara State, Nigeria.',
  keywords: 'telecommunication, CCTV, security systems, networking, DSTV installation, computer hardware, software solutions, PABX intercom, electrical appliances, repairs, maintenance, Ilorin, Kwara State, Nigeria',
  authors: [{ name: 'B FOR BEST GLOBAL VENTURE' }],
  creator: 'B FOR BEST GLOBAL VENTURE',
  publisher: 'B FOR BEST GLOBAL VENTURE',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://bforbest.com',
    siteName: 'B FOR BEST GLOBAL VENTURE',
    title: 'B FOR BEST GLOBAL VENTURE | Telecommunication & Technology Solutions',
    description: 'Professional telecommunication, CCTV security systems, networking, DSTV installations, computer hardware & software solutions, PABX intercom systems, electrical appliances, repairs, and maintenance in Ilorin, Kwara State, Nigeria.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'B FOR BEST GLOBAL VENTURE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'B FOR BEST GLOBAL VENTURE | Telecommunication & Technology Solutions',
    description: 'Professional telecommunication, CCTV security systems, networking, DSTV installations, computer hardware & software solutions, PABX intercom systems, electrical appliances, repairs, and maintenance in Ilorin, Kwara State, Nigeria.',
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
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
      { url: '/bestlogo.png', type: 'image/png' },
    ],
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'B FOR BEST GLOBAL VENTURE',
    description: 'Professional telecommunication, CCTV security systems, networking, DSTV installations, computer hardware & software solutions, PABX intercom systems, electrical appliances, repairs, and maintenance in Ilorin, Kwara State, Nigeria.',
    url: 'https://bforbest.com',
    telephone: '+2348035112404',
    email: 'contact@bforbest.com.ng',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 43 Ibrahim Taiwo Road',
      addressLocality: 'Ilorin',
      addressRegion: 'Kwara State',
      addressCountry: 'Nigeria',
    },
    openingHours: 'Mo-Fr 08:00-18:00, Sa 09:00-16:00',
    priceRange: '₦₦',
  }

  return (
    <html lang="en" className={geist.className}>
      <body className="min-h-screen">
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}