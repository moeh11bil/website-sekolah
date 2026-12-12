# Panduan Deploy di aaPanel — Website Sekolah

Panduan deploy project **Sekolah Modern** (SvelteKit + Express.js + MySQL) di server aaPanel.

---

## Ringkasan Arsitektur

| Komponen | Teknologi | Port | Catatan |
|---|---|---|---|
| Frontend | SvelteKit (adapter-static) → nginx | 80/443 | Build statis di `frontend/build/` |
| Backend | Express.js (Node.js) | 3001 | API di `/api/*`, upload di `/uploads/*`, SPA fallback |
| Database | MySQL 8.0 / MariaDB | 3306 | Schema di `backend/db_schema.sql` |
| Reverse proxy | Nginx (aaPanel) | 80/443 | Proxy `/api/` dan `/uploads/` ke backend |

Frontend dibangun menjadi file statis yang dilayani nginx. Backend Express berjalan sebagai proses (pm2) atau container Docker.

---

## Prasyarat di aaPanel

| Kebutuuan | Cara pasang di aaPanel |
|---|---|
| **LAMP/LEMP stack** | One-click di aaPanel → App Store → "Nginx" + "MySQL" |
| **Node.js** | aaPanel → App Store → "nodejs" (pilih v18 LTS atau v20+) |
| **pm2** | `npm install -g pm2` (via terminal aaPanel) |
| **Git** | `sudo apt install git` atau sudah termasuk di OS |
| **Docker** (opsional, Method 1) | aaPanel → App Store → "docker" + "docker-compose" plugin |

---

## Method 1: Deploy via Docker (Disarankan — paling simpel)

### 1.1. Persiapan file & environment

Salin semua file proyek ke server (via Git clone atau SCP/rsync):

```bash
cd /www/wwwroot
git clone https://github.com/moeh11bil/website-sekolah.git nama_domain_anda
cd nama_domain_anda
```

> Jika pakai SSH key Gagal (Permission denied): clone via HTTPS dan masukkan token GitHub.

Buat file `.env` dari template:

```bash
cd /www/wwwroot/nama_domain_anda
cp .env.example .env
```

Edit `.env` — ganti semua nilai `CHANGE_ME` / placeholder:

```bash
nano .env
```

```env
# Domain Anda
DOMAIN=yourdomain.com
FRONTEND_URL=https://yourdomain.com
BACKEND_URL=https://yourdomain.com/api

# JWT Secret — wajib kuat & unik
# Generate: openssl rand -base64 64
JWT_SECRET=<hasil_openssl_rand_base64_64_karakter>

# Database
DB_USER=sekolah
DB_PASSWORD=<password_yang_kuath>
DB_NAME=sekolah_modern

# MySQL root (untuk inisialisasi container pertama kali)
MYSQL_ROOT_PASSWORD=<password_root_kuath>
```

### 1.2. Jalankan via aaPanel Docker

1. Buka aaPanel → **Docker** (atau Docker Compose plugin).
2. Klik **Tambah Project** → pilih direktori proyek (`/www/wwwroot/nama_domain_anda`).
3. aaPanel mendeteksi `docker-compose.yml` dan memakai `expose` (port hanya dalam
   jaringan Docker, belum terbuka ke host). Tambahkan port mapping agar bisa diakses.
   Edit `docker-compose.yml` — ubah `expose` jadi `ports`:
   ```yaml
   # frontend:
   ports:
     - "8080:80"     # jangan pakai 80 (konflik dengan nginx aaPanel)

   # backend:
   ports:
     - "3001:3001"
   ```
4. Klik **Deploy**. Tunggu semua container sehat:
   ```
   aaPanel → Docker → Container → cek status "running" untuk semua 3 container
   ```
5. Port di host: **8080** (frontend nginx), **3001** (backend), **3306** (MySQL).

### 1.3. Konfigurasi domain & SSL

aaPanel nginx tetap menjadi pintu masuk (SSL termination). Buat situs yang proxy ke
container frontend di port 8080:

1. aaPanel → **Website** → **Tambah Situs** → isi domain Anda.
2. Di halaman site → **Proxy inverse** → tambah reverse proxy ke `http://127.0.0.1:8080`.
3. **SSL** → dapatkan sertifikat Let's Encrypt (pastikan DNS sudah pointing ke server ini).
4. Jika pakai Cloudflare: matikan proxy (DNS only) saat dapat sertifikat, atau pakai DNS challenge.

> Frontend nginx di dalam Docker sudah proxy `/api/*` ke container backend `backend:3001`.
> Anda tidak perlu menambah proxy `/api/` di aaPanel nginx — biarkan frontend nginx yang handle.

### 1.4. Verifikasi Docker

```bash
# Cek container running
docker ps

# Cek health backend (port 3001 di host → 3001 di container)
curl http://localhost:3001/api/health
# Expected: {"status":"ok","timestamp":"...","environment":"production","domain":"yourdomain.com"}

# Cek frontend melalui port yang dipetakan
curl -H "Host: yourdomain.com" http://localhost:8080/
```

---

## Method 2: Deploy Native (pm2 + Nginx — tanpa Docker)

Method ini lebih fleksibel jika Docker tidak tersedia atau ingin kontrol penuh.

### 2.1. Persiapan direktori & kode

```bash
cd /www/wwwroot
git clone https://github.com/moeh11bil/website-sekolah.git nama_domain_anda
cd nama_domain_anda
```

### 2.2. Set ownership ke www

aaPanel menggunakan user `www` untuk semua proses web:

```bash
chown -R www:www /www/wwwroot/nama_domain_anda
# Agar www bisa menulis uploads & logs
chmod -R g+w /www/wwwroot/nama_domain_anda/backend/uploads
mkdir -p /www/wwwroot/nama_domain_anda/backend/uploads
```

### 2.3. Buat file environment

```bash
cd /www/wwwroot/nama_domain_anda/backend
cp .env.production .env
nano .env
```

```env
NODE_ENV=production
PORT=3001
DOMAIN=yourdomain.com
FRONTEND_URL=https://yourdomain.com
BACKEND_URL=https://yourdomain.com/api

# Database — gunakan MariaDB/MySQL yang terpasang di aaPanel
DB_HOST=localhost
DB_PORT=3306
DB_USER=website_db          # gunakan user aaPanel, bukan root
DB_PASSWORD=<password_anda>
DB_NAME=sekolah_modern

# JWT — generate acak
JWT_SECRET=<openssl_rand_base64_64>

MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads
```

> **Catatan:** `DB_HOST=localhost` karena MariaDB berjalan di server yang sama. Jangan pakai `db` (itu hostname Docker).

### 2.4. Install dependensi

```bash
# Backend (tanpa dev dependencies)
cd /www/wwwroot/nama_domain_anda/backend
npm install --omit=dev --no-audit --no-fund

# Frontend
cd /www/wwwroot/nama_domain_anda/frontend
npm install --no-audit --no-fund
```

> Node.js v18+ wajib. Pastikan versi yang terpasang di aaPanel sudah benar.

### 2.5. Build frontend

```bash
npm run build
# Output di: frontend/build/
ls frontend/build/index.html  # pastikan ada
```

### 2.6. Setup database

Gunakan MySQL/MariaDB yang terpasang di aaPanel:

```bash
# Opsi A: via CLI (jika mysql client tersedia)
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS sekolah_modern CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;"
mysql -u root -p sekolah_modern < /www/wwwroot/nama_domain_anda/backend/db_schema.sql

# Opsi B: via aaPanel
# aaPanel → Database → Tambah Database → nama: sekolah_modern
# Kemudian import file SQL lewat phpMyAdmin
```

### 2.7. Jalankan migrasi (jika ada perubahan skema)

```bash
cd /www/wwwroot/nama_domain_anda/backend
node migrate-db.js
```

### 2.8. Start backend dengan pm2

```bash
cd /www/wwwroot/alikhlaskarawang.my.id/backend
pm2 start npm --name "website-backend" -- run start
pm2 save
pm2 startup
```

> pm2 akan otomatis restart proses setelah reboot server.

### 2.9. Konfigurasi situs di aaPanel

1. aaPanel → **Website** → **Tambah Situs**.
2. **Nama domain**: `yourdomain.com` (atau `www.yourdomain.com`).
3. **Root document**: `/www/wwwroot/nama_domain_anda/frontend/build`.
4. **PHP**: None (ini static site).

### 2.10. Konfigurasi Nginx reverse proxy (sunting vhost)

Buka file vhost Nginx di:

```
/www/server/panel/vhost/nginx/nama_domain_anda.conf
```

Atau gunakan **File** → buka file vhost. Tambahkan blok location berikut **sebelum** blok `location /`:

```nginx
# Proxy API ke backend Express
location /api/ {
    proxy_pass http://127.0.0.1:3001/api/;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_read_timeout 86400;
}

# Proxy uploads ke backend
location /uploads/ {
    proxy_pass http://127.0.0.1:3001/uploads/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

> **Trailing slash penting**: `proxy_pass http://127.0.0.1:3001/api/;` (dengan `/api/`) agar path `/api/auth/login` menerus ke `http://127.0.0.1:3001/api/auth/login`. Jika pakai `proxy_pass http://127.0.0.1:3001;` (tanpa trailing slash), Nginx akan memotong `/api` dari path dan backend akan menerima `/auth/login` — ini akan error 404.

### 2.11. Aktifkan SSL

1. aaPanel → **Website** → pilih domain → tab **SSL**.
2. Klik **Let's Encrypt** → **Request** (pastikan DNS mengarah ke server ini).

### 2.12. Reload Nginx

```bash
# Via aaPanel: klik "Reload" di halaman website
# Atau via terminal:
nginx -t && nginx -s reload
```

---

## Environment Variables Penting

### Backend (`backend/.env`)

| Variable | Production value | Catatan |
|---|---|---|
| `NODE_ENV` | `production` | Wajib agar `/api/routes` disabled & DB exit-on-fail |
| `PORT` | `3001` | Jangan ganti kecuali ada konflik |
| `DB_HOST` | `localhost` | Untuk native deploy. Pakai `db` untuk Docker |
| `DB_USER` | user MySQL | Jangan pakai `root` di production |
| `DB_PASSWORD` | password kuat | |
| `DB_NAME` | `sekolah_modern` | Harus sama dengan DB yg dibuat |
| `JWT_SECRET` | `openssl rand -base64 64` | Wajib unik, jangan pernah commit |
| `FRONTEND_URL` | `https://yourdomain.com` | Untuk CORS |
| `DOMAIN` | `yourdomain.com` | |

### Frontend (`frontend/.env.production`)

| Variable | Production value | Catatan |
|---|---|---|
| `VITE_API_URL` | `https://yourdomain.com/api` | Base URL API. Jika kosong → relatif path `/api/` (works via proxy) |
| `VITE_APP_URL` | `https://yourdomain.com` | |
| `VITE_APP_NAME` | `Sekolah Modern` | Opsional |

> Frontend `.env.production` di-build time — build ulang frontend jika nilainya berubah.

---

## Verifikasi Deploy

```bash
# 1. Backend langsung (bypass nginx)
curl http://127.0.0.1:3001/api/health
# Expected: {"status":"ok","timestamp":"...","environment":"production","domain":"yourdomain.com"}

curl http://127.0.0.1:3001/api/auth/me
# Expected: 401 Unauthorized (tanpa token — ini normal)

# 2. Via domain (menggunakan nginx)
curl -H "Host: yourdomain.com" http://127.0.0.1/api/health
curl -H "Host: yourdomain.com" http://127.0.0.1/

# 3. pm2 status
pm2 status | grep website-sekolah

# 4. Nginx config valid
nginx -t
```

Buka di browser:
- `https://yourdomain.com` → harus muncul halaman utama
- `https://yourdomain.com/login` → halaman login
- `https://yourdomain.com/api/health` → JSON status OK

---

## Update / Deploy Ulang

### Docker

```bash
cd /www/wwwroot/nama_domain_anda
docker compose pull       # (jika pakai image external)
docker compose build      # build ulang image
docker compose up -d      # restart dengan zero-downtime jika pakai --wait
```

### Native (pm2)

```bash
cd /www/wwwroot/nama_domain_anda

# 1. Backup .env (jangan sampai tertimpa)
cp backend/.env /tmp/env.backup

# 2. Update kode
git fetch origin main
git reset --hard origin/main
cp /tmp/env.backup backend/.env    # restore .env yang tidak di-git

# 3. Install & build
cd backend && npm install --omit=dev --no-audit --no-fund
cd ../frontend && npm install --no-audit --no-fund && npm run build
cd ..

# 4. Restart backend
pm2 restart website-sekolah --update-env

# 5. Verifikasi
curl http://127.0.0.1:3001/api/health
```

---

## Troubleshooting

| Gejala | Penyebab / Solusi |
|---|---|
| **502 Bad Gateway** | Backend mati → `pm2 status`, `pm2 restart website-sekolah`, cek port `ss -tlnp \| grep 3001` |
| **CORS error / fetch gagal** | `FRONTEND_URL` di `.env` tidak match domain → cek, restart pm2 |
| **500 Internal Server Error di `/api/`** | Database tidak connect → cek `DB_HOST`/`DB_USER`/`DB_PASSWORD`, pastikan MariaDB jalan |
| **Halaman frontend blank / loading tak henti** | `VITE_API_URL` di `.env.production` salah → frontend fetch ke URL yang salah. Build ulang frontend |
| **404 di API routes** | Nginx proxy_pass trailing slash salah → pakai `proxy_pass http://127.0.0.1:3001/api/;` dengan trailing slash |
| **Upload file gagal** | Folder `backend/uploads/` tidak writable → `chmod -R g+w backend/uploads`, `chown www:www backend/uploads` |
| **Backend exit langsung** | Cek log: `pm2 logs website-sekolah`, biasanya `.env` salah atau DB tidak connect |
| **Docker: MySQL stuck "health"** | Buka `docker compose logs db` — biasanya karena `MYSQL_ROOT_PASSWORD` kosong atau volume conflict |
| **Login gagal terus "401"** | `JWT_SECRET` berubah → semua session invalid. Generate baru & login ulang |

### Perintah debug penting

```bash
# Native
pm2 status
pm2 logs website-sekolah --lines 50
ss -tlnp | grep 3001
nginx -t
tail -f /var/log/nginx/error.log

# Docker
docker ps
docker compose logs -f backend
docker compose logs -f db
docker exec -it <mysql_container> mysql -u root -p$MYSQL_ROOT_PASSWORD -e "SHOW DATABASES;"
```

---

## Catatan Keamanan

1. **Jangan commit `.env`** — sudah ada di `.gitignore`, pastikan.
2. **Ganti `JWT_SECRET`** — gunakan `openssl rand -base64 64`, jangan pakai default.
3. **Database user** — jangan pakai `root` untuk akses app. Buat user terbatas (aaPanel → Database → Hak istimewana).
4. **File uploads** — folder `backend/uploads/` harus writable oleh `www`, tapi jangan sembarangan publicly writeable ke direktori lain.
5. **Backup rutin** — mysqldump database + backup folder `uploads/` + `.env`.
6. **HTTPS** — pastikan SSL aktif, force redirect HTTP→HTTPS di aaPanel → Website → SSL → "Force".
```
