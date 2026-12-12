# DESIGN.md — Arah Desain Website Sekolah Modern

Dokumen ini adalah sumber arah identitas visual (soul) untuk website. antislop.md adalah filter yang diterapkan di atasnya.

## Identitas
- **Nama produk:** Sekolah Modern
- **Tagline:** Pendidikan Masa Depan, Mulai dari Sini.
- **Audience:** Orang tua, siswa, dan masyarakat sekitar yang mencari pendidikan berbasis teknologi dan karakter.
- **Mood:** Optimis, menenangkan, akademik, terpercaya.

## Palet Warna
- **Primary:** Emerald (#10B981) — melambangkan pertumbuhan, kesehatan, dan harmoni.
- **Accent:** Emerald-600 (#059669) — digunakan hanya untuk aksi utama (tombol utama, tautan penting).
- **Netral:** Abu-abu, putih, hitam — untuk teks, background, dan border.
- **Alasan pemilihan warna:** Emerald dipilih karena cocok untuk konteks pendidikan (seglar, segar, positif) dan tidak mirip dengan default biru-unggu yang umum digunakan AI.

## Tipografi
- **Sans-serif:** Inter (400, 600, 700) — untuk antarmuka dan navigasi, mudah dibaca di layar kecil.
- **Serif:** Merriweather (400, 700) — untuk judul utama dan headline, menambahkan kesan akademik dan formal.
- **Alasan pemilihan tipografi:** Inter adalah font sans-serif yang netral dan terbuka; Merriweather memberikan hierarki yang jelas pada judul. Kedua font dipilih berdasarkan karakter akademik, bukan default AI.

## Dial Desain
| Dial | Nilai | Alasan |
|------|-------|--------|
| ENERGY | 2 (Balanced) | Sekolah harus terlihat profesional dan ramah, tidak terlalu kaku (1) atau terlalu eksperimental (3). |
| RHYTHM | 2 (Consistent with breaks) | Struktur konsisten untuk kemudahan navigasi, dengan beberapa section yang berbeda untuk mencegah monoton. |
| MOTION | 2 (Consistent with breaks) | Hover state dan transisi halus. Pengecualian: carousel testimoni guru di halaman beranda tetap autoplay setiap 5 detik dengan tombol jeda dan dukungan prefers-reduced-motion (permintaan eksplisit pemilik produk untuk menghindari tampilan monoton). |

## Aturan Khusus (tulisan alasan untuk setiap keputusan)
- **Warna emerald:** dipilih sebagai identitas sekolah, bukan default. Digunakan konsisten di semua komponen.
- **Gradien:** hanya digunakan sebagai aksen pada hero dan card utama, tidak meliputi seluruh halaman (R-01).
- **Ikon:** gaya garis tipis (Lucide-like) digunakan karena universal dan mudah dikenali; relevan dengan konten yang diwakili (R-04).
- **Bayangan:** digunakan selektif sebagai penskor hierarki, bukan pada setiap kartu secara seragam (R-12).
- **Animasi:** hanya hover state dan fade-in saat konten pertama kali muncul; tidak ada animasi floating/bounce pada setiap elemen (R-19).
- **Panah (`&rarr;`):** dihapus dari semua tautan karena bukan identitas default setiap tombol (R-08).
- **CTA:** spesifik pada konteks sekolah (contoh: "Lihat Profil Sekolah", "Daftar Sekarang"), tidak generik (R-15).
- **Konten default:** tidak ada konten buatan disajikan sebagai nyata. Section tanpa data nyata ditampilkan sebagai kosong dengan placeholder jujur (R-38, R-23).

## Kontraindikasi
- Tidak meniru tampilan Linear, Vercel, Stripe, atau Notion (R-30).
- Tidak menggunakan em dash dalam teks UI (R-02).
- Tidak menggunakan statistik, testimoni, atau klaim yang dibuat-buat (R-17, R-18, R-36).
- Setiap tema yang dikirim (emerald, ocean, sunset) harus berfungsi penuh di kedua mode (R-34).
