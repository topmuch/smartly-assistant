import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AeroAssist — Plateforme IA d'Assistance Aéroportuaire en Afrique",
  description: "AeroAssist connecte voyageurs, compagnies aériennes et prestataires aéroportuaires grâce à une plateforme IA intelligente. Enregistrement, bagages, paiement et plus.",
  keywords: ["AeroAssist", "aéroport", "Afrique", "IA", "voyage", "assistance", "bagages", "compagnies aériennes"],
  authors: [{ name: "AeroAssist Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "AeroAssist — Assistance Aéroportuaire IA en Afrique",
    description: "Révolutionnez votre expérience aéroportuaire avec AeroAssist.",
    siteName: "AeroAssist",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AeroAssist — Assistance Aéroportuaire IA",
    description: "Révolutionnez votre expérience aéroportuaire avec AeroAssist.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
