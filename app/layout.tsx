import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TheSwiftVibe | Premium Insulated Drinkware",
  description:
    "Discover premium insulated flasks, mugs, and accessories crafted for adventurers and everyday explorers. Free shipping on orders over €50.",
  keywords: [
    "insulated flask",
    "thermal bottle",
    "travel mug",
    "drinkware",
    "outdoor gear",
  ],
  openGraph: {
    title: "TheSwiftVibe | Premium Insulated Drinkware",
    description:
      "Discover premium insulated flasks, mugs, and accessories crafted for adventurers and everyday explorers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
