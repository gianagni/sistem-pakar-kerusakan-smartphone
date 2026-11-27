// Ikon Lucide (lucide-react), satu gaya outline yang konsisten.
// Satu ikon per kerusakan, dipakai di tile beranda, header grup
// konsultasi, dan kartu hasil supaya pengguna cepat mengenali
// kerusakannya. Pemetaan dipilih dari dunia bengkel HP, bukan acak.

import {
  Battery,
  Bluetooth,
  Camera,
  CircleDot,
  Cpu,
  Fingerprint,
  Gauge,
  Mic,
  Monitor,
  PlugZap,
  RefreshCw,
  Signal,
  Volume2,
  Wifi,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  K01: Battery, // baterai
  K02: Monitor, // LCD / layar
  K03: Fingerprint, // touchscreen / sentuhan
  K04: Volume2, // speaker
  K05: Mic, // mikrofon
  K06: Camera, // kamera
  K07: Signal, // SIM / sinyal
  K08: PlugZap, // USB / charging
  K09: Wifi, // WiFi
  K10: Bluetooth, // Bluetooth
  K11: Gauge, // sensor
  K12: CircleDot, // tombol dan vibrator
  K13: RefreshCw, // software / bootloop
  K14: Cpu, // mainboard / chip
};

export default function DamageIcon({ code, className = "h-6 w-6" }: { code: string; className?: string }) {
  const Icon = MAP[code] ?? Cpu;
  return <Icon className={className} strokeWidth={1.8} aria-hidden="true" />;
}
