import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Ornamen pembatas ala buku: garis rambut dengan satu titik emas di tengah.
 * Dipakai sebagai jeda tenang antar bagian, bukan sebagai dekorasi ramai.
 */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className="h-px flex-1 bg-stone-300" />
      <span className="h-1.5 w-1.5 rounded-full bg-emas" />
      <span className="h-px flex-1 bg-stone-300" />
    </div>
  );
}

export function SectionHeading({
  title,
  description,
  kicker,
}: {
  title: string;
  description?: string;
  kicker?: string;
}) {
  return (
    <div className="mb-6">
      {kicker ? (
        <p className="text-xs font-bold uppercase tracking-widest text-emas">{kicker}</p>
      ) : null}
      <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      {description ? <p className="mt-2 leading-relaxed text-stone-600">{description}</p> : null}
    </div>
  );
}

/** Tombol utama: hijau solid, sudut rounded-md, tanpa gradient dan tanpa panah. */
export function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center justify-center rounded-md bg-hijau px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-hijau-dark"
    >
      {children}
    </Link>
  );
}

/**
 * Statistik sebagai satu baris teks tenang (bukan 4 kartu).
 * Angka-angka di sini adalah data nyata situs, bukan klaim baru.
 */
export function StatsLine({ items }: { items: { value: string; label: string }[] }) {
  return (
    <p className="text-sm text-stone-600">
      {items.map((item, i) => (
        <span key={item.label}>
          {i > 0 ? <span className="mx-2 text-stone-400">·</span> : null}
          <span className="font-semibold text-ink">{item.value}</span> {item.label}
        </span>
      ))}
    </p>
  );
}
