import Link from "next/link";

export default function Nav() {
  return (
    <nav className="flex flex-wrap gap-4 text-sm">
      <Link href="/" className="hover:underline">Beranda</Link>
      <Link href="/konsultasi" className="hover:underline">Konsultasi</Link>
      <Link href="/basis-pengetahuan" className="hover:underline">Basis Pengetahuan</Link>
      <Link href="/admin" className="hover:underline">Admin</Link>
    </nav>
  );
}
