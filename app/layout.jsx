import { Bricolage_Grotesque, Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  title: 'Zap Wellness - Fill Your Schedule with Last-Minute Therapy Clients',
  description: 'Connect therapists with last-minute clients. Turn dead hours into revenue instantly.',
  openGraph: {
    title: 'Zap Wellness',
    description: 'Connect therapists with last-minute clients. Turn dead hours into revenue instantly.',
    url: 'https://zapwellness.club',
    siteName: 'Zap Wellness',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  )
}
