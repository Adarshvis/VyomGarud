import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VyomGarud - Advanced UAV Systems',
  description: 'Military-grade drone technology and autonomous aerial systems for defense and surveillance applications.',
  keywords: 'UAV, drone, military, defense, surveillance, autonomous systems, VyomGarud',
  authors: [{ name: 'VyomGarud' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
