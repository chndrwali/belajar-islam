import type { Metadata } from "next";
import { Suspense } from "react";
import { Amiri, Fraunces } from "next/font/google";
import Link from "next/link";
import MobileNav from "@/components/islam/mobile-nav";
import "./globals.css";

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Belajar Islam — Belajar Agama dari 0",
  description:
    "Belajar Islam dari nol: 15 materi ringkas, kuis per bagian, tryout 30 soal, galeri doa, Ratib al-Haddad, 99 Asmaul Husna, kisah 25 nabi, jurnal refleksi, dan checklist amalan harian. Gratis, tanpa login, progres tersimpan di browser kamu.",
};

const NAV = [
  { href: "/materi", label: "Materi" },
  { href: "/sholat", label: "Sholat" },
  { href: "/kuis", label: "Kuis" },
  { href: "/tryout", label: "Tryout" },
  { href: "/doa", label: "Doa" },
  { href: "/ratib", label: "Ratib" },
  { href: "/kisah", label: "Kisah" },
  { href: "/jurnal", label: "Jurnal" },
  { href: "/checklist", label: "Checklist" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${amiri.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper pb-20 font-sans text-ink md:pb-0">
        <header className="border-b border-stone-200 bg-paper">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
            <Link href="/" className="font-display text-xl font-semibold tracking-tight">
              Belajar <span className="text-hijau">Islam</span>
            </Link>
            <nav className="hidden flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-stone-600 md:flex">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href} className="transition-colors hover:text-hijau">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-16 border-t border-stone-200 bg-paper">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm leading-relaxed text-stone-600">
            <p className="font-display text-base font-semibold text-ink">
              Belajar Islam — Belajar Agama dari 0
            </p>
            <p className="mt-2">
              Materi di situs ini adalah ringkasan belajar untuk pemula. Untuk pendalaman hukum
              dan akidah, rujuk Al-Quran, kitab, dan ustadz tepercaya. Semua progres tersimpan
              hanya di browser kamu — tanpa akun, tanpa server.
            </p>
            <p className="mt-3">
              Dibuat oleh{" "}
              <span className="font-semibold text-ink">Candra Wali Sanjaya</span> —{" "}
              <a
                href="https://github.com/chndrwali/belajar-islam"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-hijau hover:underline"
              >
                github.com/chndrwali/belajar-islam
              </a>
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-medium">
              <Link href="/tentang" className="hover:text-hijau">Tentang</Link>
              <Link href="/privasi" className="hover:text-hijau">Privasi</Link>
              <Link href="/syarat" className="hover:text-hijau">Syarat</Link>
              <Link href="/asmaul-husna" className="hover:text-hijau">Asmaul Husna</Link>
              <Link href="/materi" className="hover:text-hijau">Materi</Link>
              <Link href="/tryout" className="hover:text-hijau">Tryout</Link>
            </div>
          </div>
        </footer>

        <Suspense fallback={null}>
          <MobileNav />
        </Suspense>
      </body>
    </html>
  );
}
