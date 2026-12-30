# Website Sekolah

Sistem informasi sekolah berbasis web untuk profil institusi, berita, galeri, dan pengelolaan konten. Aplikasi mendukung tiga peran pengguna: **Admin**, **Guru**, dan **Siswa**.

[![Website](https://img.shields.io/badge/Website-Live-2563eb?style=for-the-badge)](https://alikhlaskarawang.my.id)
[![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)](https://kit.svelte.dev/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)

## Fitur Utama

- Profil sekolah dan halaman informasi yang dapat dikelola
- Berita dan artikel dengan alur publikasi
- Galeri foto dengan kategori
- Manajemen pengguna dan peran
- Dashboard khusus Admin, Guru, dan Siswa
- Analitik kunjungan dan pengunjung unik
- Unggah dan pengelolaan gambar
- Autentikasi JWT dengan perlindungan route
- Pembaruan aplikasi dari dashboard dan mekanisme cadangan
- Tema terang dan gelap

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Frontend | SvelteKit 4, Vite, TypeScript, Tailwind CSS |
| Backend | Node.js, Express 5 |
| Database | MySQL / MariaDB |
| Autentikasi | JSON Web Token dan bcrypt |
| Upload gambar | Multer dan Sharp |
| Deployment | Docker Compose, PM2, Nginx, atau aaPanel |

## Struktur Proyek

```text
website-sekolah/
├── frontend/           # Aplikasi SvelteKit
├── backend/            # REST API Express
│   ├── routes/         # Endpoint API
│   ├── middleware/     # Autentikasi dan error handling
│   ├── uploads/        # Berkas unggahan
│   └── db_schema.sql   # Skema dan data awal database
├── docker-compose.yml  # Menjalankan frontend, backend, dan MySQL
├── deploy.sh           # Skrip deployment ke server aaPanel
└── package.json        # Perintah pengembangan di tingkat root
```

## Persyaratan

- Node.js 18 atau lebih baru
- npm
- MySQL 8 atau MariaDB
- Docker dan Docker Compose (opsional)

## Instalasi Lokal

### 1. Kloning repository

```bash
git clone https://github.com/moeh11bil/website-sekolah.git
cd website-sekolah
```

### 2. Instal dependensi

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 3. Siapkan environment

Salin contoh environment backend dan sesuaikan nilainya:

```bash
cp backend/.env.example backend/.env
```

Contoh konfigurasi penting:

```env
NODE_ENV=development
PORT=3001
DOMAIN=localhost
FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sekolah_modern

JWT_SECRET=ubah_dengan_secret_yang_acak_dan_panjang
```

> Jangan commit berkas `.env`. Gunakan nilai `JWT_SECRET` yang unik untuk setiap lingkungan.

### 4. Buat database

```bash
mysql -u root -p < backend/db_schema.sql
```

Atau jalankan migrasi aplikasi:

```bash
npm run migrate --prefix backend
```

### 5. Jalankan aplikasi

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001`

Untuk menjalankan secara terpisah:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

## Menjalankan dengan Docker

Salin environment Docker lalu jalankan:

```bash
cp .env.example .env
docker compose up -d --build
```

Layanan yang dijalankan:

- Frontend
- Backend Express
- MySQL 8
- Volume database dan unggahan

## Build Produksi

```bash
npm run build --prefix frontend
npm start --prefix backend
```

Hasil build frontend tersedia di `frontend/build` dan dapat disajikan oleh Nginx sebagai situs statis.

## Deployment

Repository menyediakan:

- `docker-compose.yml` untuk deployment dengan container
- `deploy.sh` untuk deployment di server aaPanel dengan PM2 dan Nginx
- Endpoint update dan mekanisme rollback pada dashboard backend

Contoh struktur reverse proxy Nginx:

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:3001;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}

location /uploads/ {
    proxy_pass http://127.0.0.1:3001;
}
```

Setelah deployment, pastikan MySQL, environment backend, izin direktori unggahan, SSL, dan proses PM2 sudah dikonfigurasi.

## Akun Awal

Skema database menyediakan akun awal untuk pengujian. Segera ganti kredensial dan password setelah instalasi.

| Username | Peran |
| --- | --- |
| `admin` | Admin |
| `teacher1` | Guru |
| `student1` | Siswa |

## Dokumentasi Tambahan

- `DEPLOYMENT_GUIDE.md` — panduan deployment dan pembaruan
- `PEDOMAN_SISTEM_INFORMASI.md` — referensi teknis
- `PEDOMAN_SISTEM_INFORMASI_FORMAT_BARU.md` — pedoman penggunaan

## Kontribusi

1. Fork repository
2. Buat branch fitur
3. Jalankan pengujian atau pengecekan yang tersedia
4. Ajukan Pull Request dengan deskripsi perubahan yang jelas

## Lisensi

Gunakan lisensi proyek ini sesuai kebijakan institusi. Tambahkan berkas `LICENSE` sebelum distribusi publik.
