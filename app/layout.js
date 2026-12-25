import "./globals.css";
import SiteShell from "./components/SiteShell";

const title = "Oktacon blog";
const description = "Technical articles, practical tutorials, product documentation and developer training from Oktacon.";

// Use the publicly accessible production origin, not localhost, for social sharing.
// On Vercel the production URL is picked up automatically if no custom URL is set.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
const metadataBase = new URL(siteUrl);
const shareImage = new URL("/images/oktacon-preview.jpg", metadataBase).href;

export const metadata = {
  metadataBase,
  title,
  description,
  applicationName: title,
  publisher: "Oktacon",
  keywords: ["Oktacon", "Software engineering", "Developer blog", "Technical documentation", "Developer training"],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: title,
    title,
    description,
    images: [
      { url: shareImage, secureUrl: shareImage.startsWith("https:") ? shareImage : undefined, type: "image/jpeg", width: 1200, height: 630, alt: "Oktacon blog — engineering insights and developer resources" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: shareImage, alt: "Oktacon blog" }],
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
