import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = { title: "Hallownest Goods" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-neutral-900 antialiased">
        <Providers>
          <div className="bg-neutral-900 px-6 py-2 text-center text-xs tracking-wide text-white">
            New arrivals from Hallownest
          </div>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
