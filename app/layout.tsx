import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'R Sumanth — Full-Stack Developer & AI Architecture Enthusiast',
  description:
    'Portfolio of R Sumanth, a Full-Stack Developer specialising in bridging AI backend logic with intuitive frontend UI. Experienced in React, Next.js, Python, FastAPI, and the MERN stack.',
  keywords: [
    'Full-Stack Developer',
    'AI Architecture',
    'React',
    'Next.js',
    'Python',
    'FastAPI',
    'MERN Stack',
    'R Sumanth',
  ],
  authors: [{ name: 'R Sumanth' }],
  openGraph: {
    title: 'R Sumanth — Full-Stack Developer',
    description:
      'Bridging AI backend logic with intuitive frontend UI. View my projects, experience, and skills.',
    type: 'website',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">{children}</body>
      {process.env.NODE_ENV === 'production' && <Analytics />}
    </html>
  )
}
