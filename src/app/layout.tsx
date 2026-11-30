import type { Metadata } from "next";
// Fonts are loaded locally; Google Font imports removed due to offline build constraints
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Toasts from '@/components/ui/Toast';

// Font variables removed; using system fonts



export const metadata: Metadata = {
  title: "PANEL | Gastronomie d'Exception",
  description: "L'art de la sauce, réinventé pour l'excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="light">
      <body
        className="antialiased bg-white font-body-md text-on-surface"
        suppressHydrationWarning
      >
        <Navbar />
        <Toasts />
        {children}
        <Footer />
      </body>
    </html>
  );
}
