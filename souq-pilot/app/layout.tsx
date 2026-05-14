import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Souq Pilot — منصة التجارة الفاخرة',
  description: 'اكتشف تجربة تسوق استثنائية مع Souq Pilot — جودة لا تُضاهى، خدمة لا تُنسى',
  keywords: 'souq pilot, تجارة إلكترونية, تسوق, منتجات فاخرة',
  openGraph: {
    title: 'Souq Pilot',
    description: 'منصة التجارة الإلكترونية الفاخرة',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
