import { IBM_Plex_Sans_Thai, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../context/AppContext";
import SiteShell from "../components/SiteShell";

const ibmThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-thai",
  display: "swap"
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap"
});

export const metadata = {
  metadataBase: new URL("https://thisiskkc.com"),
  title: {
    default: "Thisiskkc (KKC) — หม่องนี่คือขอนแก่น | ที่พักขอนแก่น เที่ยวไหนดี แผนที่คาเฟ่",
    template: "%s | Thisiskkc (KKC)"
  },
  description:
    "คู่มือคนมาเยือนขอนแก่น (KKC) ครบจบในที่เดียว — คัดสรรที่พักขอนแก่น ใกล้ มข. สนามบิน KKC บึงแก่นนคร พร้อมแพลนเที่ยวขอนแก่น แผนที่คาเฟ่ และวิธีเดินทางจากสนามบิน",
  keywords: [
    "kkc",
    "thisiskkc",
    "ที่พักขอนแก่น",
    "ขอนแก่น เที่ยวไหนดี",
    "คาเฟ่ขอนแก่น",
    "สนามบินขอนแก่น kkc",
    "โรงแรมขอนแก่น",
    "ที่พักใกล้ มข",
    "ที่พักใกล้สนามบินขอนแก่น"
  ],
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Thisiskkc",
    statusBarStyle: "black-translucent"
  },
  icons: {
    icon: [
      { url: "/assets/app-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/assets/app-icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [{ url: "/assets/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "Thisiskkc (KKC)",
    title: "Thisiskkc (KKC) — หม่องนี่คือขอนแก่น | ที่พักขอนแก่น เที่ยวไหนดี แผนที่คาเฟ่",
    description: "คู่มือคนมาเยือนขอนแก่น (KKC) รวมที่พักขอนแก่น แพลนเที่ยว แผนที่คาเฟ่ และข้อมูลสนามบิน KKC"
  }
};

export const viewport = {
  themeColor: "#12315B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Thisiskkc (KKC)",
    alternateName: ["KKC", "This is KKC", "ดิสอีสเคเคซี ขอนแก่น"],
    url: "https://thisiskkc.com/",
    inLanguage: "th-TH"
  };

  return (
    <html lang="th" className={`${ibmThai.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="font-sans bg-kkc-ice text-kkc-navy dark:bg-kkc-dark dark:text-slate-50 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <AppProvider>
          <SiteShell>{children}</SiteShell>
        </AppProvider>
      </body>
    </html>
  );
}
