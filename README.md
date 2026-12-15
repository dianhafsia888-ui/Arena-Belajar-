# Arena Belajar Kelas 4 — SD Negeri 2 Bulusari (Paket GitHub Pages)

Arsitektur aplikasi sudah dipisah sepenuhnya menjadi dua portal terpisah agar siswa tidak bisa mengakses halaman guru:
1. **`index.html` (Portal Siswa)**: Halaman utama yang dibagikan kepada siswa. Bersih tanpa tombol/akses menuju akun guru.
2. **`guru.html` (Portal Wali Kelas)**: Halaman khusus guru yang dilindungi gerbang login sebelum masuk ke dashboard sidebar.

## Daftar File
- `index.html` & `student-app.js` : Portal Belajar Siswa (ID Siswa, Misi PR, Latihan Mandiri 7 Mapel, & Bukti Nilai Offline)
- `guru.html` & `teacher-app.js` : Portal Administrasi Guru (Login Terkunci, Rekap Nilai, Analisis Butir Soal, Kelola Misi, Data ID Siswa, Cetak A4, & Pengaturan)
- `shared-data.js` : Bank soal 7 mata pelajaran & penyimpanan data terstruktur
- `manifest.json` & `sw.js` : Dukungan PWA Offline
- `.nojekyll` : Konfigurasi wajib GitHub Pages

## Cara Upload ke GitHub Pages
1. Ekstrak seluruh isi ZIP ini ke satu folder.
2. Unggah semua file ke repositori GitHub Anda lalu aktifkan **Settings → Pages → Branch: `main`**.
3. **Alamat untuk Siswa**: `https://username.github.io/nama-repo/` (otomatis membuka `index.html`).
4. **Alamat Khusus Guru**: `https://username.github.io/nama-repo/guru.html` (simpan tautan ini khusus untuk Anda).

## Kredensial Login Guru
- Username: `hendri` | Password: `4321`
