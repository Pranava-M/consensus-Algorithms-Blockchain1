import type { Metadata, Viewport } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/layout/CustomCursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import PageLoader from "@/components/layout/PageLoader";
import GlobalChainBackground from "@/components/layout/GlobalChainBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://consensus-algorithms-blockchain.vercel.app"),
  title: {
    default: "Consensus Algorithms in Blockchain — A Comparative Explorer",
    template: "%s · Consensus Explorer",
  },
  description:
    "An interactive, comparative explorer of blockchain consensus algorithms — Proof of Work, Proof of Stake, DPoS, PBFT, PoA, Proof of History, Proof of Burn, PoET, and Proof of Space & Time — with trilemma scoring, real chains, and a compatibility matrix.",
  keywords: [
    "blockchain consensus algorithms",
    "proof of work",
    "proof of stake",
    "blockchain trilemma",
    "delegated proof of stake",
    "practical byzantine fault tolerance",
  ],
  openGraph: {
    title: "Consensus Algorithms in Blockchain — A Comparative Explorer",
    description:
      "How blockchains agree, what it costs them, and which real networks made each trade-off.",
    type: "website",
    siteName: "Consensus Explorer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Consensus Algorithms in Blockchain — A Comparative Explorer",
    description:
      "How blockchains agree, what it costs them, and which real networks made each trade-off.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2ede3",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Consensus Algorithms in Blockchain — A Comparative Explorer",
  description:
    "An interactive, comparative explorer of blockchain consensus algorithms with trilemma scoring, real chains, and a compatibility matrix.",
  about: [
    "Proof of Work",
    "Proof of Stake",
    "Delegated Proof of Stake",
    "Practical Byzantine Fault Tolerance",
    "Proof of Authority",
    "Proof of History",
    "Proof of Burn",
    "Proof of Elapsed Time",
    "Proof of Space and Time",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased selection:bg-accent selection:text-cream">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageLoader />
        <GlobalChainBackground />
        <SmoothScroll>
          <ScrollProgress />
          <CustomCursor />
          <div className="noise-overlay" />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
