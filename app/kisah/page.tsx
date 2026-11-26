import type { Metadata } from "next";
import Link from "next/link";
import { KISAH_NABI } from "@/lib/islam/kisah";
import { SectionHeading } from "@/components/islam/shared";

export const metadata: Metadata = {
  title: "Kisah Nabi | Belajar Islam",
  description:
    "25 kisah nabi dan rasul: cobaannya, doanya, dan pelajaran untuk hati. Diringkas dari Al-Quran.",
};

export default function KisahPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <SectionHeading
        title="Kisah 25 Nabi & Rasul"
        description="Kisah para nabi bukan dongeng — tiap kisah membawa pelajaran tentang sabar, taat, dan kembali kepada Allah. Diringkas dari Al-Quran; bagian yang tidak diceritakan rinci tidak ditambah detail rekaan."
      />
      <div className="divide-y divide-stone-200 border-y border-stone-200">
        {KISAH_NABI.map((kisah, i) => (
          <Link
            key={kisah.slug}
            href={`/kisah/${kisah.slug}`}
            className="group flex gap-4 py-5 sm:gap-6"
          >
            <span className="w-10 shrink-0 font-display text-2xl font-semibold text-emas">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-display text-lg font-semibold group-hover:text-hijau">
                  {kisah.name}
                </span>
                <span dir="rtl" className="font-arabic text-2xl text-hijau">
                  {kisah.arabic}
                </span>
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                {kisah.summary}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
