# Website Undangan Pernikahan Ega & Nia

Situs ini adalah undangan digital mobile-first untuk acara pernikahan Ega Lana Wibowo dan Karunia Riski Apri Hesi.

## Fitur

* Halaman utama undangan dengan detail mempelai.
* Form konfirmasi (RSVP) yang menyimpan data ke Supabase.
* Halaman admin `admin.html` untuk melihat daftar RSVP dan mengirim WhatsApp.
* Skema database Supabase tersedia di `supabase-schema.sql`.

## File penting

* `index.html` — halaman undangan utama.
* `admin.html` — panel admin untuk manajemen undangan.
* `styles.css` — styling responsif untuk tampilan mobile.
* `app.js` — logika Supabase, form, dan tautan WhatsApp.
* `supabase-schema.sql` — tabel `rsvp` untuk menyimpan konfirmasi.

## Setup Supabase

1. Buat proyek baru di Supabase.
2. Buka SQL Editor di Supabase.
3. Salin dan jalankan isi `supabase-schema.sql`.
4. Buka `app.js` dan ganti:
   * `SUPABASE_URL` dengan URL Supabase Anda.
   * `SUPABASE_ANON_KEY` dengan anon public key dari Settings > API.

## Menjalankan secara lokal

Cukup buka `index.html` dan `admin.html` di browser atau gunakan server statis sederhana:

```bash
python3 -m http.server 8000
```

Lalu buka `http://127.0.0.1:8000`.

## Deploy ke Vercel

1. Push repositori ini ke GitHub.
2. Buat project baru di Vercel dan pilih repositori.
3. Pastikan `index.html`, `admin.html`, `styles.css`, dan `app.js` ada di root.
4. Gunakan variabel lingkungan Vercel jika ingin menyembunyikan kunci (opsional):
   * `VITE_SUPABASE_URL`
   * `VITE_SUPABASE_ANON_KEY`

> Catatan: Saat ini `app.js` menggunakan konstanta langsung. Untuk keamanan produksi, gunakan environment variable atau server proxy untuk menyembunyikan kunci.

## Cara menggunakan admin

1. Buka `admin.html` setelah deploy.
2. Tambahkan tamu baru atau lihat daftar RSVP.
3. Tombol WhatsApp di halaman admin bisa dipakai untuk mengirim pesan undangan langsung.

## Catatan penting

* Pastikan kunci Supabase tidak terpublish secara publik pada repositori publik jika Anda ingin menjaga privasi.
* Ganti teks undangan WhatsApp di `getInviteText()` bila perlu.
