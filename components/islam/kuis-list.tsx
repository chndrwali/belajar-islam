"use client";

import Link from "next/link";
import { QUIZ_META } from "@/lib/islam/quiz-questions";
import { useProgress } from "@/lib/islam/progress";

export function KuisList() {
  const { progress } = useProgress();

  return (
    <div className="divide-y divide-stone-200 border-y border-stone-200">
      {QUIZ_META.map((meta, i) => {
        const best = progress.quizBest[meta.id];
        return (
          <Link
            key={meta.id}
            href={`/kuis/${meta.id}`}
            className="group flex gap-4 py-5 sm:gap-6"
          >
            <span className="w-10 shrink-0 font-display text-2xl font-semibold text-emas">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-semibold group-hover:text-hijau">
                {meta.title}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                {meta.description}
              </span>
              <span className="mt-2 block text-xs font-medium text-stone-500">
                10 soal · 4 pilihan jawaban
              </span>
              <span className="mt-1 block text-sm font-semibold text-hijau">
                {best !== undefined ? `Skor terbaik: ${best}/10` : "Belum pernah dikerjakan"}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
