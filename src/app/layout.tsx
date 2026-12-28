import type { Metadata } from "next";
import { WebsiteAnalytics } from "@/components/website-analytics";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { homeTitle, homeDescription, siteBaseUrl } from "@/lib/seo";
import { ThemeProvider } from "@/components/ui/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: { default: homeTitle, template: `%s | ${siteConfig.name}` },
  description: homeDescription,
  authors: [{ name: siteConfig.name, url: siteBaseUrl }],
  creator: siteConfig.name,
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
        <WebsiteAnalytics />
      </body>
    </html>
  );
}
