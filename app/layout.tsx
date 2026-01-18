import type React from "react"
import type { Metadata } from "next"
import { Inter, Instrument_Serif } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  display: "swap",
  preload: true,
})

export const metadata: Metadata = {
  title: "Kanad Bahalkar | Fractional CPO & AI Product Leadership",
  description:
    "Empowering seed-stage founders at the intersection of AI and Product Leadership. CEO at Potion, former Google UX Engineer. Expert in AI strategy, product-market fit, and 0-to-1 product development.",
  keywords: "Fractional CPO, Chief Product Officer, AI Product Strategy, Product Leadership, AI Consulting, Product Management, Startup Advisor, Product-Market Fit, AI Strategy, Tech Leadership",
  authors: [{ name: "Kanad Bahalkar" }],
  creator: "Kanad Bahalkar",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kanadbahalkar.com",
    title: "Kanad Bahalkar | Fractional CPO & AI Product Leadership",
    description: "Empowering seed-stage founders with strategic AI product leadership. Building products from 0 to 1.",
    siteName: "Kanad Bahalkar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanad Bahalkar | Fractional CPO & AI Product Leadership",
    description: "Empowering seed-stage founders with strategic AI product leadership. Building products from 0 to 1.",
    creator: "@[your-twitter-handle]",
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Get GA Measurement ID from environment variables
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} antialiased`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:wght@400&display=swap" />
        
        {/* Google Analytics */}
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
