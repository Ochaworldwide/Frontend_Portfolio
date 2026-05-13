import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from 'next-themes'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Frontend Developer Portfolio | Creative Web Experiences',
  description: 'Frontend/full-stack developer crafting beautiful, scalable web experiences. View my projects, skills, and experience.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/light.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/dark.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/dark.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Frontend Developer Portfolio',
    description: 'Crafting beautiful, scalable web experiences',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
