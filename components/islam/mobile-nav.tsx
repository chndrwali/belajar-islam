"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookMarked,
  BookOpen,
  CheckSquare,
  HeartHandshake,
  Home,
  ListChecks,
  MoonStar,
  MoreHorizontal,
  NotebookPen,
  ScrollText,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

// Alasan (R-31): situs dipakai seperti aplikasi belajar, jempol menjangkau
// bawah. Sembilan menu kebanyakan untuk satu bar (maks 5 slot), jadi 4 utama
// + Lainnya yang membuka sheet berisi sisanya.
const PRIMARY = [
  { href: "/materi", label: "Materi", icon: BookOpen },
  { href: "/sholat", label: "Sholat", icon: MoonStar },
  { href: "/kuis", label: "Kuis", icon: ListChecks },
  { href: "/doa", label: "Doa", icon: HeartHandshake },
];

const MORE = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/tryout", label: "Tryout", icon: Trophy },
  { href: "/ratib", label: "Ratib al-Haddad", icon: ScrollText },
  { href: "/kisah", label: "Kisah Nabi", icon: BookMarked },
  { href: "/asmaul-husna", label: "Asmaul Husna", icon: Sparkles },
  { href: "/jurnal", label: "Jurnal", icon: NotebookPen },
  { href: "/checklist", label: "Checklist", icon: CheckSquare },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Navigasi utama"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-paper md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-5">
          {PRIMARY.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 py-2 text-[11px] leading-none ${
                    active ? "font-semibold text-hijau" : "text-stone-600 hover:text-hijau"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`mt-1 h-1 w-1 rounded-full ${active ? "bg-emas" : "bg-transparent"}`}
                  />
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="nav-sheet"
              className="flex min-h-14 w-full flex-col items-center justify-center gap-0.5 py-2 text-[11px] leading-none text-stone-600 hover:text-hijau"
            >
              <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
              Lainnya
              <span aria-hidden="true" className="mt-1 h-1 w-1 rounded-full bg-transparent" />
            </button>
          </li>
        </ul>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-pointer bg-ink/40"
          />
          <div
            id="nav-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Semua halaman"
            className="absolute inset-x-0 bottom-0 rounded-t-lg border-t border-stone-200 bg-paper px-4 pt-2"
            style={{ paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom))" }}
          >
            <div className="flex items-center justify-between py-2">
              <p className="font-display text-base font-semibold">Semua halaman</p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
                className="flex h-11 w-11 items-center justify-center rounded-md text-stone-600 hover:text-hijau"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <ul className="divide-y divide-stone-200">
              {MORE.map((item) => {
                const active = isActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-12 items-center gap-3 py-3 text-[15px] ${
                        active ? "font-semibold text-hijau" : "text-ink hover:text-hijau"
                      }`}
                    >
                      <Icon className="h-5 w-5 text-stone-600" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
