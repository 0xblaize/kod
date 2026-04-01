import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kōd — Universal Debugger & Fix Engine',
  description: 'Debug anything. Any language. Instantly. Paste your broken code Kōd finds the bug, explains it, fixes it.',
  keywords: ['debugger', 'code', 'developer tools', 'web3', 'solidity', 'javascript', 'python'],
  authors: [{ name: '0xblaize', url: 'https://0xblaize-v36z.vercel.app' }],
  openGraph: {
    title: 'Kōd — Universal Debugger',
    description: 'Debug anything. Any language. Instantly.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
