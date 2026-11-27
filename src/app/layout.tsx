import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

// Dua typeface yang jelas berbeda perannya, sesuai skill
// frontend-design: Space Grotesk untuk judul (geometris, karakter
// teknis meja kerja), Inter untuk isi (netral, mudah dibaca).
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sistem Pakar Kerusakan Smartphone Android",
  description: "Sistem pakar diagnosa kerusakan smartphone Android menggunakan Forward Chaining dan Certainty Factor.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${display.variable} ${body.variable} bg-[#eef0f7] text-slate-900`}>
        <div className="min-h-screen md:flex">
          <Sidebar />
          <div className="min-w-0 flex-1 md:ml-60">
            <main className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-8">{children}</main>
            <footer className="px-4 pb-8 text-center text-xs text-slate-500">
              Forward Chaining + Certainty Factor. Nilai CF dan estimasi biaya
              adalah estimasi awal yang wajib divalidasi teknisi.
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
