import type { Metadata } from "next";
import Link from "next/link";
import { MATERIALS, SECTION_INFO } from "@/lib/islam/materials";
import { DOA_ENTRIES } from "@/lib/islam/doa";
import { KISAH_NABI } from "@/lib/islam/kisah";
import { FAQ_ITEMS } from "@/lib/islam/faq";
import type { SectionKey } from "@/lib/islam/types";
import { Ornament, PrimaryButton, SectionHeading, StatsLine } from "@/components/islam/shared";
import { HomeProgress } from "@/components/islam/home-progress";

export const metadata: Metadata = {
  title: "Belajar Islam — Belajar Agama dari 0",
  description:
    "Belajar Islam dari nol: 15 materi ringkas, kuis per bagian, tryout 30 soal, galeri doa, Ratib al-Haddad, 99 Asmaul Husna, kisah 25 nabi, jurnal refleksi, dan checklist amalan harian. Gratis, tanpa login.",
};

const SECTION_ORDER: SectionKey[] = ["akidah", "ibadah", "quran", "sirah", "akhlak"];

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const doaHighlight = DOA_ENTRIES.slice(0, 3);
  const kisahHighlight = KISAH_NABI.slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero yang sunyi: basmalah, satu kalimat, satu aksi utama */}
      <section className="py-14 text-center sm:py-20">
        <p className="font-arabic text-3xl text-hijau sm:text-4xl" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Belajar Islam dari nol, pelan-pelan, sampai paham.
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-stone-600">
          Materi ringkas untuk pemula, kuis di tiap bagian, tryout campuran, galeri doa, kisah
          para nabi, dan jurnal refleksi. Gratis, tanpa login — progresmu tersimpan di browser
          kamu sendiri.
        </p>
        <div className="mt-8">
          <PrimaryButton href="/materi">Mulai Belajar</PrimaryButton>
          <p className="mt-3 text-sm text-stone-600">
            atau{" "}
            <Link href="/tryout" className="font-semibold text-hijau hover:underline">
              coba tryout 30 soal
            </Link>
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-md">
          <StatsLine
            items={[
              { value: "15", label: "materi ringkas" },
              { value: "50", label: "soal kuis" },
              { value: "30", label: "soal tryout" },
              { value: "99", label: "Asmaul Husna" },
            ]}
          />
        </div>
      </section>

      <Ornament className="mx-auto max-w-md" />

      {/* Progres */}
      <section className="mt-10">
        <HomeProgress />
      </section>

      {/* Lima bagian belajar — daftar isi bernomor */}
      <section className="mt-14">
        <SectionHeading
          title="Lima bagian belajar"
          description="Mulai dari akidah sebagai fondasi, lalu ibadah, Al-Quran, sirah, dan akhlak sehari-hari."
        />
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {SECTION_ORDER.map((key, i) => {
            const count = MATERIALS.filter((m) => m.section === key).length;
            return (
              <Link
                key={key}
                href="/materi"
                className="group flex gap-4 py-5 sm:gap-6"
              >
                <span className="w-10 shrink-0 font-display text-2xl font-semibold text-emas">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-semibold group-hover:text-hijau">
                    {SECTION_INFO[key].name}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                    {SECTION_INFO[key].description}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-medium text-stone-500">
                  {count} materi
                </span>
              </Link>
            );
          })}
          <Link href="/asmaul-husna" className="group flex gap-4 py-5 sm:gap-6">
            <span className="w-10 shrink-0 font-display text-2xl font-semibold text-emas">
              06
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-semibold group-hover:text-hijau">
                Asmaul Husna
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                99 nama Allah yang indah, beserta arti singkatnya. Bisa dicari per nama.
              </span>
            </span>
            <span className="shrink-0 text-sm font-medium text-stone-500">99 nama</span>
          </Link>
          <Link href="/ratib" className="group flex gap-4 py-5 sm:gap-6">
            <span className="w-10 shrink-0 font-display text-2xl font-semibold text-emas">
              07
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-semibold group-hover:text-hijau">
                Ratib al-Haddad
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                Wirid harian dari Imam al-Haddad — 34 bagian lengkap dengan teks Arab, latin,
                arti, dan jumlah bacaan.
              </span>
            </span>
            <span className="shrink-0 text-sm font-medium text-stone-500">34 bagian</span>
          </Link>
        </div>
      </section>

      {/* Daftar materi — indeks bernomor */}
      <section className="mt-14">
        <SectionHeading
          title="Daftar materi"
          description="15 materi ringkas — masing-masing bisa dibaca dalam 15 sampai 30 menit."
        />
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {MATERIALS.map((m, i) => (
            <Link
              key={m.slug}
              href={`/materi/${m.slug}`}
              className="group flex gap-4 py-5 sm:gap-6"
            >
              <span className="w-10 shrink-0 font-display text-2xl font-semibold text-emas">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold uppercase tracking-widest text-emas">
                  {SECTION_INFO[m.section].name}
                </span>
                <span className="mt-1 block font-display text-lg font-semibold leading-snug group-hover:text-hijau">
                  {m.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                  {m.short}
                </span>
              </span>
              <span className="shrink-0 text-sm font-medium text-stone-500">
                {m.estimatedMinutes} menit
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Sorotan Doa */}
      <section className="mt-14">
        <SectionHeading
          title="Doa sehari-hari"
          description="Doa yang dipakai setiap hari, lengkap dengan teks Arab, latin, dan artinya."
        />
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {doaHighlight.map((doa) => (
            <Link key={doa.id} href="/doa" className="group block py-5">
              <span className="block font-display text-lg font-semibold group-hover:text-hijau">
                {doa.title}
              </span>
              <span dir="rtl" className="font-arabic mt-3 block text-right text-xl leading-loose">
                {doa.arabic}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-stone-600">
                {doa.meaning}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-5">
          <Link href="/doa" className="font-semibold text-hijau hover:underline">
            Lihat semua doa
          </Link>
        </p>
      </section>

      {/* Sorotan Kisah Nabi */}
      <section className="mt-14">
        <SectionHeading
          title="Kisah para nabi"
          description="25 kisah nabi dan rasul — cobaannya, doanya, dan pelajaran untuk hati."
        />
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {kisahHighlight.map((kisah, i) => (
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
                  <span dir="rtl" className="font-arabic text-xl text-hijau">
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
        <p className="mt-5">
          <Link href="/kisah" className="font-semibold text-hijau hover:underline">
            Lihat semua kisah
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-14">
        <SectionHeading title="Pertanyaan yang sering ditanyakan" />
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer font-display text-lg font-semibold marker:text-emas">
                {item.question}
              </summary>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
