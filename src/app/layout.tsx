import type { Metadata, Viewport } from "next";
import "@fontsource/syne/500.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/animations/SmoothScrollProvider";
import { SignaturePreloader } from "@/components/layout/SignaturePreloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SOCIAL_LINKS } from "@/data/social";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aaditya-sharma.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aaditya Sharma — Developer & AI/ML Student Portfolio",
    template: "%s | Aaditya Sharma",
  },
  description:
    "Portfolio of Aaditya Sharma, a B.Tech CSE (AI & ML) student at Geeta University building responsive web applications with React, Next.js, TypeScript, and exploring data analytics and applied ML.",
  keywords: [
    "Aaditya Sharma",
    "Developer Portfolio",
    "B.Tech CSE AI ML",
    "Geeta University",
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Aaditya Sharma" }],
  creator: "Aaditya Sharma",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Aaditya Sharma Portfolio",
    title: "Aaditya Sharma — Developer & AI/ML Student Portfolio",
    description:
      "Web projects, verified certificates, internship records, and applied ML prototypes by Aaditya Sharma.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaditya Sharma — Developer & AI/ML Student Portfolio",
    description:
      "Web projects, verified certificates, internship records, and applied ML prototypes by Aaditya Sharma.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Aaditya Sharma",
    url: siteUrl,
    jobTitle: "Computer Science Engineering Student & Web Developer",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Geeta University",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Panipat",
        addressRegion: "Haryana",
        addressCountry: "IN",
      },
    },
    sameAs: SOCIAL_LINKS.map((s) => s.url),
  };

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#080808] text-[#F1F1F1] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SmoothScrollProvider>
          <SignaturePreloader />
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
