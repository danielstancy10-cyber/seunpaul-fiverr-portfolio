import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#080d16",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: "Stancy Group | Recruitment, Talent Sourcing & Digital Solutions",
    template: "%s | Stancy Group",
  },
  description: "Stancy Group, founded by Stancy Daniel, supports recruitment, talent sourcing, candidate screening, executive search and digital business solutions.",
  metadataBase: new URL("https://stancygroup.vercel.app"),
  robots: { index: true, follow: true },
  alternates: { canonical: "https://stancygroup.vercel.app" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Stancy Group | Recruitment & Digital Solutions",
    description: "Recruitment, talent sourcing, candidate screening and digital solutions.",
    type: "website",
    url: "https://stancygroup.vercel.app",
    siteName: "Stancy Group",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stancy Group | Digital Experiences & Systems",
    description: "Web development, AI automation, digital business systems and recruitment landing pages.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
