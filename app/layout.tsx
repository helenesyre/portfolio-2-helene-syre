import type { Metadata } from "next";
import { Poppins, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/navigation/Navbar";
import Footer from "./_components/footer/Footer";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import { Suspense } from "react";

config.autoAddCss = false;

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Helene Syre | Portfolio",
  description:
    "Welcome to my portfolio! Explore my creative projects with graphic design and front-end development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${poppins.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        {/* Navigation */}
        <Suspense>
          <Navbar />
        </Suspense>
        <main className="flex flex-col flex-1">{children}</main>
        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
