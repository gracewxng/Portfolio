import "../global.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Grace Wang",
  description: "Grace Wang's personal corner of the internet. Business + Computer Science at UBC, software experience, selected projects, and a little pink.",
  metadataBase: new URL("https://gracewang.vercel.app"),
  openGraph: {
    title: "grace’s life diary ♡",
    description: "A glimpse into my life, work, and the things I love.",
    url: "/",
    type: "website",
    images: [{ url: "/diary-share-card.jpg", width: 1200, height: 630, alt: "A pink desktop window that reads grace’s life diary" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "grace’s life diary ♡",
    description: "A glimpse into my life, work, and the things I love.",
    images: ["/diary-share-card.jpg"],
  },
  icons: { icon: { url: "/diary-heart.svg", type: "image/svg+xml" } },
};
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
