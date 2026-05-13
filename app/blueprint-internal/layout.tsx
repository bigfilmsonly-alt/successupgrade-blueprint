import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function InternalBlueprintLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
