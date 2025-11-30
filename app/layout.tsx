import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Yamato Seika - Fresh Fruits & Vegetables | 大和青果",
  description: "Premium organic fruits and vegetables delivered fresh to your doorstep. Fresh produce, local delivery, organic vegetables, fresh fruits. 大和青果 - 新鮮な果物と野菜をお届けします。",
  keywords: "Arai,nakano,yamatoseikaarai,yamatoseika nakano,fresh fruits, vegetables, organic produce, local delivery, fresh food, 大和青果, 新鮮な果物, 野菜, オーガニック, 地元配送",
  authors: [{ name: "Yamato Seika" }],
  creator: "Yamato Seika",
  publisher: "Yamato Seika",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "GgV-WxiEsEOYs74yBbZlj-686RwUPrxB2pD9QiVXM9g",
  },
  metadataBase: new URL('https://www.yamatoseikaarai.com'),
  alternates: {
    canonical: 'https://www.yamatoseikaarai.com',
  },
  openGraph: {
    title: "Yamato Seika - Fresh Fruits & Vegetables | 大和青果新井",
    description: "Premium organic fruits and vegetables delivered fresh to your doorstep. Fresh produce, local delivery, organic vegetables, fresh fruits.",
    url: 'https://www.yamatoseikaarai.com',
    siteName: 'Yamato Seika',
    images: [
      {
        url: '/fresh-produce.jpg',
        width: 1200,
        height: 630,
        alt: 'Fresh fruits and vegetables from Yamato Seika',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Yamato Seika - Fresh Fruits & Vegetables | 大和青果",
    description: "Premium organic fruits and vegetables delivered fresh to your doorstep.",
    images: ['/fresh-produce.jpg'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: 'Next.js'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

