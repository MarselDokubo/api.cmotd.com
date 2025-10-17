import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const siteName = "Center For Marine and Offshore Technology Development";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://api.cmotd.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  description:
    "This is the official API for the Research Center for Marine and Offshore Technology Development",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName, url: siteUrl, images: ["/og.png"] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1220",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
