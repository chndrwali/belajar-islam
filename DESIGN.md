# DESIGN.md — Belajar Islam

> Arah desain situs ini. Baca file ini dulu sebelum mengubah tampilan apa pun,
> lalu pakai `antislop.md` sebagai filter. Jangan membalik urutannya.

## Produk

Belajar Islam dari nol: 15 materi ringkas, kuis, tryout, galeri doa, Ratib
al-Haddad, 99 Asmaul Husna, kisah 25 nabi, jurnal refleksi, checklist amalan
harian, dan tata cara sholat. Gratis, tanpa login, progres di browser.

## Audiens

Pemula Muslim Indonesia segala usia, mayoritas baca dari HP, sering dibaca
santai di waktu luang. Mereka datang untuk belajar, bukan untuk dikesankan.

## Bahasa visual

**Buku yang tenang.** Situs ini harus terasa seperti buku yang bagus, bukan
seperti landing page SaaS. Tenang, hangat, hormat pada isinya. Satu halaman
satu fokus. Tidak ada yang berteriak.

Reading this as: situs belajar agama untuk pemula, dalam bahasa visual buku
cetak yang hangat, dial **ENERGY 1 / RHYTHM 2 / MOTION 1**.

## Palet

Maksimal 2 warna inti + 1 aksen. Netral tidak dihitung.

| Peran | Warna | Alasan |
|---|---|---|
| Kertas (background) | krem hangat `#FAF6EF` | kertas buku, bukan putih steril |
| Tinta (teks, heading) | hijau-hitam `#14261B` | tinta yang hangat, bukan hitam keras |
| Primer | hijau zamrud gelap `#14532D` | hijau Islam yang tenang dan berwibawa; warna identitas situs |
| Aksen | emas redup `#92400E` | dipakai hemat: momen kaligrafi Arab, nomor bab, status aktif |
| Netral | stone untuk teks sekunder dan garis rambut | pemisah, bukan dekorasi |

Larangan: tidak ada gradient, tidak ada glow, tidak ada glassmorphism, tidak
ada ungu/biru neon, tidak ada warna kelima. Tombol primer hijau solid, bukan
gradient. Emas tidak boleh dipakai sebagai warna tombol utama.

## Tipografi

| Peran | Font | Alasan |
|---|---|---|
| Judul / display | Fraunces (Google Fonts, via `next/font`) | serif editorial yang hangat dan seperti buku; beda dari sans default AI |
| Isi | tumpukan sans sistem (default Tailwind `font-sans`) | netral dan mudah dibaca panjang; Inter hanya bila ada alasan, dan tidak ada |
| Arab | Amiri (sudah dimuat) | kaligrafi Arab yang benar; ukuran besar, `dir="rtl"` |

Satu ukuran display untuk judul halaman, judul seksi satu tingkat di bawahnya.
Isi bacaan memakai leading longgar (relaxed/loose) dan lebar baris seperti
buku. Tidak ada huruf monospace besar sebagai hiasan, tidak ada label
uppercase dengan tracking ekstrem.

## Motif identitas

- **Kaligrafi Arab sebagai momen identitas**: basmalah di hero, blok ayat/doa
  dalam Amiri besar, pembatas ornamen tipis (garis rambut + satu titik emas).
- **Bab bernomor seperti isi buku**: "Bab 01", "Bab 02" — bukan kartu-kartu
  identik.
- **Garis rambut, bukan kartu**: pemisah antar item adalah garis tipis, bukan
  kotak berbayangan. Kertas tidak melayang, jadi **tidak ada shadow sama
  sekali** di situs ini.

## Layout & komponen

- **Hero yang sunyi**: basmalah (Amiri), satu kalimat, satu aksi utama.
  Bukan dua tombol pill gradient.
- **Daftar isi, bukan grid kartu**: daftar materi, doa, kisah, dan ratib
  tampil sebagai indeks bernomor dengan garis rambut antar baris. Kartu hanya
  dipakai di tempat yang memang butuh wadah interaktif (kuis, tryout).
- **Statistik bukan 4 kartu**: satu baris teks tenang, misal "15 materi ·
  50 soal kuis · 30 soal tryout · 99 Asmaul Husna".
- **Radius konsisten**: tombol dan input `rounded-md`; kartu yang tersisa
  `rounded-lg`. Tidak ada pill di mana-mana, tidak ada `rounded-3xl`.
- **Tombol**: hijau solid, teks putih, tanpa panah `→` di setiap tombol.
  Link teks berwarna hijau atau bergaris bawah, bukan panah dekoratif.
- **Satu focal point per layar**: tiap halaman punya satu hal yang paling
  penting, sisanya mengalah.
- **Tema terang saja**: seperti buku kertas. Tidak ada toggle dark mode —
  keputusan sadar dari identitas produk, bukan penundaan.
- **Navigasi mobile (27 Nov 2026)**: header hanya brand; navigasi pindah ke
  bottom bar — 4 utama (Materi, Sholat, Kuis, Doa) + "Lainnya" yang membuka
  sheet "Semua halaman" (Beranda, Tryout, Ratib, Kisah, Asmaul Husna, Jurnal,
  Checklist). Alasan: situs dipakai seperti aplikasi belajar, jempol
  menjangkau bawah; 9 menu kebanyakan untuk satu bar (maks 5 slot). Status
  aktif: hijau + titik emas. Konten diberi jarak bawah 80px di mobile +
  safe-area supaya tidak ketutup bar. Desktop tetap nav bar atas seperti
  semula.
- **Mobile dulu**: satu kolom, target sentuh 44px, tidak ada overflow
  horizontal, teks tidak keluar dari wadah.
- **Motion**: hanya hover state. Tidak ada animasi loop, tidak ada fade-up di
  semua elemen.

## Yang TIDAK boleh diubah

- Semua konten di `lib/islam/*` (materi, doa, kisah, ratib, Asmaul Husna,
  kuis, tryout, FAQ). Isi dan copy sudah bagus; yang diubah hanya desain.
- Semua route, semua fungsi (progres localStorage, logika kuis, timer
  tryout, jurnal, checklist), metadata SEO dan JSON-LD.
- Teks Arab dan sumbernya (QS + kitab klasik).
- Jangan menambah angka, testimoni, atau klaim baru.

## Anti-slop

Mode **during**: aturan anti-slop dipakai sambil membangun. Sebelum menyerahkan
hasil, jalankan Delivery Gate dan laporkan PASS/FAIL per item dengan bukti.
Aturan kunci yang paling sering dilanggar desain lama: R-01 (gradient tanpa
tujuan), R-05 (layout template), R-14 (kartu identik), R-29 (palet),
R-31 (setiap keputusan wajib ada alasan satu baris), R-37 (arah desain wajib
ada — file ini adalah arahnya).
