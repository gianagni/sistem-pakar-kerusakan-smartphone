"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, Home, Settings, Smartphone, Stethoscope, Wrench, type LucideIcon } from "lucide-react";

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/konsultasi", label: "Konsultasi", icon: Stethoscope },
  { href: "/basis-pengetahuan", label: "Basis Pengetahuan", icon: BookOpen },
  { href: "/admin", label: "Admin", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Sidebar desktop: navy gelap seperti referensi, menempel di kiri.
          Ini meja kerja teknisi: gelap, tenang, dan hanya satu aksen pink
          untuk halaman yang sedang dibuka. */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col bg-[#151530] p-5 text-white md:flex">
        <Link href="/" className="group flex items-center gap-3">
          <span className="icon-badge flex h-11 w-11 items-center justify-center rounded-full bg-[#fce7f3] text-[#9d174d]">
            <Wrench className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-base font-bold leading-tight">Sistem Pakar</span>
            <span className="block text-xs text-slate-300">Smartphone Android</span>
          </span>
        </Link>
        <nav className="mt-8 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-3 rounded-full px-4 py-3 text-sm font-medium transition ${
                  active ? "text-[#151530]" : "text-slate-200 hover:bg-white/10"
                }`}
              >
                {/* Pil aktif meluncur dari satu menu ke menu lain. */}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-[#fce7f3]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon className="relative h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        {/* Kartu kecil di bawah sidebar: maskot HP yang sedang diperbaiki,
            satu sentuhan lucu tanpa mengganggu navigasi. */}
        <div className="mt-auto space-y-3">
          <div className="rounded-2xl bg-white/10 p-4">
            <span className="animate-float flex h-10 w-10 items-center justify-center rounded-full bg-[#fce7f3] text-[#9d174d]">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-xs font-semibold text-white">HP kamu bisa diselamatkan</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Centang gejalanya, biar sistem yang menebak kerusakannya.
            </p>
          </div>
          <p className="border-t border-white/15 pt-4 text-xs leading-relaxed text-slate-300">
            Forward Chaining + Certainty Factor. Hasil adalah perkiraan awal,
            bukan vonis final.
          </p>
        </div>
      </aside>

      {/* Bar atas mobile: logo navy + navigasi ikon di bawahnya. */}
      <header className="bg-[#151530] text-white md:hidden">
        <div className="flex items-center gap-3 px-4 py-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fce7f3] text-[#9d174d]">
            <Wrench className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <p className="text-base font-bold leading-tight">Sistem Pakar</p>
            <p className="text-xs text-slate-300">Smartphone Android</p>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-medium ${
                  isActive(item.href) ? "bg-[#fce7f3] text-[#151530]" : "bg-white/10 text-slate-200"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
    </>
  );
}
