import type { Metadata } from "next";
import OpenInApp from "./OpenInApp";

// A live trip sharing link. With DriveParty installed, iOS opens the app
// before this page loads (universal link). This page is for everyone else:
// it offers to open the app, and says where to get it.

const TOKEN = /^[A-Za-z0-9_-]{20,64}$/;

export const metadata: Metadata = {
  title: "Canlı yolculuk paylaşımı — Drive Party",
  description: "Bir arkadaşın yolculuklarını Drive Party'de seninle canlı paylaşıyor.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Canlı yolculuk paylaşımı",
    description: "Bir arkadaşın yolculuklarını Drive Party'de seninle canlı paylaşıyor. Açmak için dokun.",
    siteName: "Drive Party",
    type: "website",
    locale: "tr_TR",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Drive Party" }],
  },
};

export default async function LiveSharePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <OpenInApp token={TOKEN.test(token) ? token : null} />;
}
