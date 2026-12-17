import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Typing Master - Premium Typing Speed & Learning Platform",
  description: "Learn touch typing, improve your WPM, and track your progress with Typing Master.",
  keywords: "typing, typing test, WPM, touch typing, learn to type",
  openGraph: {
    title: "Typing Master - Premium Typing Speed & Learning Platform",
    description: "Learn touch typing, improve your WPM, and track your progress.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col antialiased">
        <div className="flex flex-1">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 md:ml-64">
            <nav className="h-16 border-b border-border bg-background/95 backdrop-blur sticky top-0 z-40">
              <div className="flex items-center justify-between h-full px-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                    TM
                  </div>
                  <span className="text-xl font-bold text-foreground tracking-tight">Typing Master</span>
                </div>
                <MobileNav />
              </div>
            </nav>
            <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-background">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
