import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import ChatBotWidget from '@/components/ChatBotWidget'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Portfolio | Full-Stack & AI Engineer',
  description:
    'Personal portfolio showcasing AI/ML, Data Science, and Fullstack projects built with Next.js 14, TypeScript, and Framer Motion.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-gray-950 text-white min-h-screen`}
      >
        <Navbar />
        <main className="pt-16">{children}</main>
        <ChatBotWidget />
      </body>
    </html>
  )
}
