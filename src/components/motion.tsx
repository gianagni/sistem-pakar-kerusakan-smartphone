"use client";

// Pembungkus motion yang dipakai di seluruh aplikasi. Satu bahasa gerak
// saja: spring yang lembut untuk masuk, dan micro-interaction untuk aksi
// pengguna. Tidak ada fade/slide yang sama di tiap section. Semua gerak
// dimatikan bila pengguna memilih reduced motion.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const EASE_SPRING = { type: "spring" as const, stiffness: 260, damping: 24 };

/** Muncul saat mount, naik sedikit + fade. Dipakai hemat: hero, judul
    section, dan kartu hasil saja. Bukan tiap kartu. Sengaja pakai
    `animate` (bukan `whileInView`): konten di atas lipatan harus
    langsung tampil begitu halaman dimuat, bukan menunggu deteksi
    viewport yang bisa telat di screenshot / load lambat. */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...EASE_SPRING, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Kontainer stagger: anak-anaknya masuk satu per satu dengan jeda kecil.
    Dipakai di grid tile beranda saja, supaya grid terasa hidup saat load. */
export function Stagger({
  children,
  className,
  stagger = 0.04,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: 0.15 } } }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: EASE_SPRING },
};

/** Angka CF yang menghitung naik dari 0 ke target saat kartu hasil
    muncul. Satu-satunya angka yang bergerak, karena inilah hasil ukur
    yang paling penting. */
export function CountUp({
  value,
  suffix = "%",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      // ease-out cubic: cepat di awal, melambat di akhir.
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased * 10) / 10);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduce]);

  return (
    <span ref={ref} className={className}>
      {Number.isInteger(display) ? display : display.toFixed(1)}
      {suffix}
    </span>
  );
}
