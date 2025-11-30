import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Tools Hub - Discover the Best AI Tools & Software",
  description: "Explore 50+ AI tools across 13 categories. Find the perfect AI assistant for text generation, image creation, code development, and more. Compare features, pricing, and user reviews.",
  keywords: ["AI tools", "artificial intelligence", "ChatGPT", "Midjourney", "AI software", "machine learning", "automation", "productivity"],
  authors: [{ name: "AI Tools Hub Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "AI Tools Hub - Discover the Best AI Tools",
    description: "Explore 50+ AI tools across 13 categories. Find the perfect AI assistant for your needs.",
    url: "https://ai-tools-hub.vercel.app",
    siteName: "AI Tools Hub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tools Hub - Discover the Best AI Tools",
    description: "Explore 50+ AI tools across 13 categories. Find the perfect AI assistant for your needs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
