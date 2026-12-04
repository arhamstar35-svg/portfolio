import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Zoha Noman — Social Scientist · Public Health · Research & Evaluation',
  description:
    'Portfolio of Zoha Noman, Project Officer at AWF Pvt Ltd and Social Sciences of Health graduate (NUMS) working in public health research, programme evaluation and sustainable development.',
  generator: 'v0.app',
  authors: [{ name: 'Zoha Noman', url: 'https://www.linkedin.com/in/zoha-noman-300537243' }],
  openGraph: {
    title: 'Zoha Noman — Public Health Research & Evaluation',
    description: 'Social scientist supporting research, evaluation and development programmes.',
    type: 'profile',
    images: ['/images/zoha-noman.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080d1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark bg-background ${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
