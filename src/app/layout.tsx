import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://oladevx.web.app"),
  title: "Oladevx — Olamide Emmanuel Stephen | Product Builder & Software Developer",
  description:
    "I don't just write code. I build digital products, solve practical problems, and turn ideas into working software, web platforms, and automated business systems.",
  openGraph: {
    title: "Oladevx — Ideas to Impact. Powered by Tech.",
    description:
      "Digital portfolio of Olamide Emmanuel Stephen — Software Developer, Product Builder, Technology Consultant & Business Automation Specialist.",
    url: "https://oladevx.web.app",
    siteName: "Oladevx",
    type: "website",
    images: [
      {
        url: "/work/founder.jpg",
        width: 1080,
        height: 1350,
        alt: "Olamide Emmanuel Stephen — Founder of Oladevx",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oladevx — Ideas to Impact. Powered by Tech.",
    description:
      "Software developer building digital products, modern websites, and automated systems.",
    images: ["/work/founder.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-crimson focus:text-white focus:px-4 focus:py-2.5 focus:text-xs focus:font-mono focus:font-semibold"
        >
          Skip to main content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
