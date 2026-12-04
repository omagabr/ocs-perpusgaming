# OCS Web (tahap 1)

1. Jalankan backend dulu (lihat ocs-backend/README.md).
2. `cp .env.example .env.local`, isi URL dan anon key dari Supabase > Project Settings > API (anon key, bukan service role).
3. `npm install` lalu `npm run dev`, buka http://localhost:3000
4. Admin: /masuk/admin (username `admin`, kata sandi awal dari ADMIN_INITIAL_PASSWORD), lalu wajib ganti kata sandi.

Tahap 1: login pembaca dan admin, guard rute berbasis peran (middleware), sidebar, notifikasi realtime, dasbor dengan data nyata.

## Tahap 2: Buku dan Anggota
- Jalankan `schema-patch-tahap2.sql` sekali di Supabase SQL Editor.
- Tambahkan `SUPABASE_SERVICE_ROLE_KEY` ke `.env.local`. Kunci ini hanya dipakai server (`lib/server.ts`, `app/api/anggota`). Jangan pakai awalan NEXT_PUBLIC_.

## Tahap 3: Transaksi
Peminjaman (banyak buku sekaligus), pengembalian, pembatalan, tandai denda lunas, dan bukti cetak. Semua perubahan lewat fungsi `rpc_*` di database, jadi tidak perlu SQL tambahan.

## Tahap 4: Portal pembaca
- Jalankan `schema-patch-tahap4.sql` sekali di Supabase SQL Editor.
- Rute baru: /daftar, /lupa-sandi, /atur-sandi, /pembaca (beranda), /pembaca/katalog, /pembaca/pinjaman, /pembaca/notifikasi, /pembaca/profil.
- Di Supabase > Authentication > URL Configuration, tambahkan `http://localhost:3000/atur-sandi` dan `/masuk` ke Redirect URLs agar tautan email berfungsi.

## Tahap 5: Laporan, pengaturan, pencarian, log
- Jalankan `npm install` lagi (ada paket baru: jspdf, jspdf-autotable).
- Laporan PDF: /admin/laporan. Pengaturan: /admin/pengaturan. Log: /admin/aktivitas. Pencarian global: tombol di header atau Ctrl+K.
- Dasbor memakai filter periode (hari ini sampai rentang kustom) untuk grafik.
