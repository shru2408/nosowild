
import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nosowild | Tours & Travel",
    template: "%s | Nosowild",
  },

  description:
    "Discover unforgettable camping, trekking and adventure experiences with Nosowild Tours and Travel.",

  applicationName: "Nosowild",

  keywords: [
    "Nosowild",
    "Tours and Travel",
    "Manali Camping",
    "Himachal Trekking",
    "Adventure Travel",
    "Mountain Experiences",
  ],

  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geist.variable} ${playfair.variable} antialiased`}
      >
        {children}

        <Toaster
          position="top-right"
          richColors
          closeButton
        />
      </body>
    </html>
  );
}
