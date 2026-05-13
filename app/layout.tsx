import type { Viewport } from 'next'
import './globals.css'

export const metadata = {
  title: 'SuccessUpgrade.ai Blueprint',
  description: 'Business Blueprint System',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#000' }}>{children}</body>
    </html>
  )
}
