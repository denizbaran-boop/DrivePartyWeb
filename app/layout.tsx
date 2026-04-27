import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.driveparty.online"),
  title: "Drive Party — Sosyal Sürüş ve Konvoy Koordinasyon Uygulaması",
  description:
    "Arkadaşlarınla sürüş partileri oluştur, canlı konum paylaş, ortak rotada ilerle ve yolculuk maliyetlerini daha kolay planla. Drive Party çok yakında.",
  keywords: [
    "sürüş uygulaması",
    "sosyal sürüş",
    "konvoy koordinasyonu",
    "yolculuk paylaşımı",
    "yakıt hesaplama",
    "rota paylaşımı",
    "drive party",
  ],
  alternates: {
    canonical: "https://www.driveparty.online/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Drive Party — Sosyal Sürüş ve Konvoy Koordinasyon Uygulaması",
    description:
      "Arkadaşlarınla sürüş partileri oluştur, canlı konum paylaş ve ortak rotada ilerle. Çok yakında.",
    url: "https://www.driveparty.online/",
    siteName: "Drive Party",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Drive Party sosyal sürüş ve konvoy koordinasyonu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Drive Party — Sosyal Sürüş ve Konvoy Koordinasyon Uygulaması",
    description:
      "Arkadaşlarınla sürüş partileri oluştur, canlı konum paylaş ve ortak rotada ilerle. Çok yakında.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#080810] text-white`}>
        {children}
      </body>
    </html>
  );
}
