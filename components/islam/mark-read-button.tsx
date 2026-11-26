"use client";

import { useState } from "react";
import { BookCheck, BookOpen } from "lucide-react";
import { useProgress } from "@/lib/islam/progress";

export function MarkReadButton({ slug }: { slug: string }) {
  const { progress, update } = useProgress();
  const [justMarked, setJustMarked] = useState(false);
  const isRead = progress.readMaterials.includes(slug);

  if (isRead) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-md bg-hijau-soft px-5 py-2.5 text-sm font-semibold text-hijau">
          <BookCheck className="h-4 w-4" /> Sudah dibaca
        </span>
        <button
          type="button"
          onClick={() => {
            update((p) => ({
              ...p,
              readMaterials: p.readMaterials.filter((s) => s !== slug),
            }));
            setJustMarked(false);
          }}
          className="rounded-md border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50"
        >
          Batalkan tanda
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => {
          update((p) => ({
            ...p,
            readMaterials: [...p.readMaterials, slug],
          }));
          setJustMarked(true);
        }}
        className="inline-flex items-center gap-2 rounded-md bg-hijau px-6 py-3 text-sm font-semibold text-white hover:bg-hijau-dark"
      >
        <BookOpen className="h-4 w-4" /> Tandai sudah dibaca
      </button>
      {justMarked ? (
        <span className="text-sm font-medium text-hijau">
          Tersimpan di browser kamu.
        </span>
      ) : null}
    </div>
  );
}
