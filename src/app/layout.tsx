import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import { site } from "@/content/site";
import "./globals.css";

// The Livin' Inspired wordmark is set in Montserrat; it is the only typeface on the site.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Livin’ Inspired | Bali Yoga & Somatics Teacher Trainings",
    template: "%s | Livin’ Inspired",
  },
  description: site.description,
  icons: { icon: site.stamp },
  openGraph: {
    type: "website",
    siteName: site.name,
    images: ["/images/carlos-livin-inspired-yoga-bali.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1a1a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[70] rounded-full bg-amber px-5 py-3 text-sm text-bg-deep focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
