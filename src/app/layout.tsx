import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Petals & Flour | Artisan Cake Recipes",
  description: "Discover stunning, professional-grade cake recipes for every occasion. From wedding masterpieces to decadent chocolate delights.",
  openGraph: {
    title: "Petals & Flour | Artisan Cake Recipes",
    description: "Discover stunning, professional-grade cake recipes for every occasion.",
    images: ["/images/hero-cake.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petals & Flour | Artisan Cake Recipes",
    description: "Discover stunning, professional-grade cake recipes for every occasion.",
    images: ["/images/hero-cake.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

