import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Namsa Prestige Tours – Luxury African Travel Experiences",
    template: "%s | Namsa Prestige Tours",
  },
  description:
    "Discover breathtaking safaris, pristine beaches, and rich cultural heritage with Namsa Prestige Tours — your gateway to curated luxury experiences across Africa.",
  keywords: [
    "Africa safari",
    "luxury travel",
    "Maasai Mara",
    "Zanzibar tours",
    "Kenya tours",
    "Diani Beach",
    "African travel packages",
    "Namsa Prestige",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://namsaprestige.com",
    siteName: "Namsa Prestige Tours",
    title: "Namsa Prestige Tours – Luxury African Travel Experiences",
    description:
      "Curated luxury safaris, beach retreats, and cultural tours across Africa.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Namsa Prestige Tours – African Savanna at Golden Hour",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Namsa Prestige Tours",
    description: "Luxury African travel experiences, curated for you.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  metadataBase: new URL("https://namsaprestige.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${dmSans.variable} font-body antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>

      </body>
    </html>
  );
}