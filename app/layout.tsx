import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#080d16",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: "Stancy Group | Web Development, AI Automation & Digital Systems",
    template: "%s | Stancy Group",
  },
  description: "Stancy Group, founded by Stancy Daniel in Nigeria, delivers web development, AI automation, digital business systems, recruitment landing pages and lead-generation experiences.",
  metadataBase: new URL("https://stancygroup.vercel.app"),
  robots: { index: true, follow: true },
  alternates: { canonical: "https://stancygroup.vercel.app" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Stancy Group | Digital Experiences & Systems",
    description: "Web development, AI automation, digital business systems and recruitment landing pages.",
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
