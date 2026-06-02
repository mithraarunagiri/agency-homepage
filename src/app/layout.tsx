import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NovaForge | Premium Design Agency",
  description:
    "NovaForge is a premium digital design agency specializing in UI/UX design, web development, branding, and growth-focused digital experiences.",
  metadataBase: new URL("https://novaforge-agency.vercel.app"),
  keywords: [
    "design agency",
    "ui ux design",
    "next.js agency",
    "web development",
    "branding",
    "digital marketing",
  ],
  openGraph: {
    title: "NovaForge | Premium Design Agency",
    description:
      "We design and build modern digital experiences that increase conversions, trust, and long-term growth.",
    url: "https://novaforge-agency.vercel.app",
    siteName: "NovaForge",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NovaForge Design Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
