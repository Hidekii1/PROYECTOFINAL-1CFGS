import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TickerBar from "@/components/layout/TickerBar";
import EdCursor from "@/components/layout/EdCursor";
import ScrollToTop from "@/components/layout/ScrollToTop";
import PageTransition from "@/components/transitions/PageTransition";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cloudium Labs — Cloud sin fricción",
  description:
    "Software empresarial para gestionar tus recursos en la nube — orquestación, observabilidad y FinOps en una sola plataforma. Desde Madrid, con cinco sedes en España.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="relative min-h-screen bg-paper text-ink">
          <EdCursor />
          <ScrollToTop />
          <TickerBar />
          <Navbar />
          <main className="relative">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
