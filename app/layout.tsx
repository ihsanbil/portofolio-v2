import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ihsan Bilhaq | STEM Teacher & Web Developer",
  description:
    "Ihsan Bilhaq teaches coding through Scratch, Roblox Studio, web scripting, and PictoBlox—and builds web apps with React, Next.js, PHP, and Laravel. Education and software development in one place.",
  keywords: ["STEM teacher", "web developer", "Scratch", "Roblox", "Laravel", "Next.js", "education", "portfolio", "Jakarta"],
  authors: [{ name: "Ihsan Bilhaq" }],
  openGraph: {
    title: "Ihsan Bilhaq | STEM Teacher & Web Developer",
    description: "Teaching coding and building web applications. Project-based learning and real-world development.",
    type: "website",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} antialiased font-body`} suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
