import type { Metadata } from 'next'
import '../public/globals.css'

export const metadata: Metadata = {
  title: 'Neon80',
  description: 'AM Neon 80 keyboard configurator',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
