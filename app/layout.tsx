import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kanishk Gehlot | AIML Developer',
  description: 'Portfolio of Kanishk Gehlot (Krishna) — B.Tech AI & ML student, developer, and creative thinker from JIET, Jodhpur.',
  keywords: ['Kanishk Gehlot', 'Krishna', 'AIML', 'Developer', 'Portfolio', 'JIET'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  )
}
