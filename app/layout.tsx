import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getUsernameForDisplay } from "@/lib/github";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://otabek.dev"),
  title: "OTABEK — Developer",
  description: "A digital portfolio of Otabek — projects, code, and experiments.",
  openGraph: {
    title: "OTABEK — Developer",
    description: "A digital portfolio of Otabek — projects, code, and experiments.",
    type: "website",
    url: "https://otabek.dev"
  },
  twitter: {
    card: "summary_large_image",
    title: "OTABEK — Developer",
    description: "A digital portfolio of Otabek — projects, code, and experiments."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const username = getUsernameForDisplay();
  const githubUrl = `https://github.com/${username}`;

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body antialiased">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-neon focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-bg"
        >
          Skip to content
        </a>
        <Background />
        <CustomCursor />
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
        <Footer githubUrl={githubUrl} />
      </body>
    </html>
  );
}
