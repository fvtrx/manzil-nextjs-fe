import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Hanken_Grotesk, Amiri_Quran } from "next/font/google";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const quran = Amiri_Quran({
  subsets: ["arabic", "latin"],
  weight: "400",
  variable: "--font-quran",
  display: "swap",
});

export const metadata: Metadata = {
  title: "منزل - Manzil",
  description:
    "Himpunan ayat-ayat Al-Quran untuk tujuan pelindungan diri dan kesembuhan.",
  robots: "follow, index",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Manzil",
    description:
      "Bacaan ayat-ayat Manzil dengan teks Arab, terjemahan Bahasa Melayu dan audio bacaan.",
    type: "website",
    siteName: "Manzil",
    url: "https://quran-manzil.com",
    images: [
      {
        url: "/manzil-logo.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manzil",
    description:
      "Bacaan ayat-ayat Manzil dengan teks Arab, terjemahan Bahasa Melayu dan audio bacaan.",
    images: ["/manzil-logo.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#efedea" },
    { media: "(prefers-color-scheme: dark)", color: "#141312" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ms" className={`${sans.variable} ${quran.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Script
          data-name="BMC-Widget"
          data-cfasync="false"
          src="https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js"
          data-id="fvtrx"
          data-description="Support me on Buy me a coffee!"
          data-message="Assalamualaikum w.b.t. Terima kasih kerana sudi singgah ke Quran-Manzil.com! Jika anda ingin menyalurkan sumbangan demi tujuan penambahbaikan laman Quran-Manzil ini, boleh terus salurkan sumbangan anda melalui widget Buy Me A Coffee saya ini 😊"
          data-color="#1E1D1B"
          data-position="Right"
          data-x_margin="18"
          data-y_margin="104"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
