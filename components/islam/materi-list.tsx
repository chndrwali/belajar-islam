"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { SectionKey } from "@/lib/islam/types";
import { MATERIALS, SECTION_INFO } from "@/lib/islam/materials";
import { useProgress } from "@/lib/islam/progress";

const SECTION_ORDER: SectionKey[] = ["akidah", "ibadah", "quran", "sirah", "akhlak"];

export function MateriList() {
  const { progress } = useProgress();

  return (
    <div className="space-y-12">
      {SECTION_ORDER.map((key) => {
        const items = MATERIALS.filter((m) => m.section === key);
        if (items.length === 0) return null;
        return (
          <section key={key}>
            <h2 className="font-display text-xl font-semibold">{SECTION_INFO[key].name}</h2>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">
              {SECTION_INFO[key].description}
            </p>
            <div className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
              {items.map((m) => {
                const read = progress.readMaterials.includes(m.slug);
                const no = MATERIALS.findIndex((x) => x.slug === m.slug) + 1;
                return (
                  <Link
                    key={m.slug}
                    href={`/materi/${m.slug}`}
                    className="group flex gap-4 py-5 sm:gap-6"
                  >
                    <span className="w-10 shrink-0 font-display text-2xl font-semibold text-emas">
                      {String(no).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-lg font-semibold leading-snug group-hover:text-hijau">
                        {m.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                        {m.short}
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-stone-500">
                        <span>{m.estimatedMinutes} menit</span>
                        {read ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-hijau">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Sudah dibaca
                          </span>
                        ) : null}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
