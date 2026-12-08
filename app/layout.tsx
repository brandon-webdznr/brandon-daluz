import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const _geistSans = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Brandon Da Luz | Web Developer in Seminole, FL',
  description:
    'Brandon Da Luz is a web developer and co-owner of Web.dznr in Seminole, Florida. I build fast, clean websites for small businesses across the US.',
  generator: 'v0.app',
  authors: [{ name: 'Brandon Da Luz' }],
  openGraph: {
    title: 'Brandon Da Luz | Web Developer in Seminole, FL',
    description:
      'I build fast, clean websites for small businesses across the US.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0f14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
