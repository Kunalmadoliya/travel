import "./globals.css";
import type {Metadata} from "next";
import {Inter} from "next/font/google";

const inter = Inter({subsets: ["latin"], weight: ["400", "500", "600", "700"]});

export const metadata: Metadata = {
  title: "True Travel Partners — Premium Travel & Luxury Car Rentals",
  description:
    "Discover extraordinary destinations with bespoke travel experiences and premium luxury car rentals. Your journey, perfected.",
  openGraph: {
    title: "True Travel Partners — Premium Travel & Luxury Car Rentals",
    description:
      "Discover extraordinary destinations with bespoke travel experiences and premium luxury car rentals.",
    images: [
      {
        url: "https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg",
      },
    ],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
