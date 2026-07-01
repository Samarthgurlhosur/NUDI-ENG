import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { BottomNav } from "@/components/layout/BottomNav";
import { AuthGuard } from "@/components/layout/AuthGuard";

const nunito = Nunito({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nudi English",
  description: "Learn English easily through Kannada. Fun, free, and effective.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-surface-hover)]">
        <AuthGuard>
          <TopBar />
          <main className="flex-1 w-full max-w-3xl mx-auto px-4 pb-20 md:pb-4 pt-20">
            {children}
          </main>
          <BottomNav />
        </AuthGuard>
      </body>
    </html>
  );
}
