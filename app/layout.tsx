import type { Metadata } from "next"
import { Gochi_Hand, Fredoka } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { Providers } from "@/components/providers"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { site } from "@/content/site"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"

// Fredoka — rounded, friendly. Used for all body text, headings, project details, etc.
const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

// Gochi Hand — handwritten, matches the sky doodle aesthetic. Used for hero intro only.
const gochiHand = Gochi_Hand({
  subsets: ["latin"],
  variable: "--font-gochi-hand",
  weight: "400",
  display: "swap",
})

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.tagline,
  openGraph: { title: site.name, description: site.tagline, type: "website" },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fredoka.variable} ${gochiHand.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased bg-[var(--bg)] text-[var(--ink)]">
        <Providers>
          <Nav />
          <main className="pt-14">{children}</main>
          <Footer />
        </Providers>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
