# Arena Belajar Kelas 4 — SD Negeri 2 Bulusari (Versi GitHub Pages)

Paket ini sudah disusun khusus untuk diunggah ke **GitHub Pages** (tanpa file konfigurasi Netlify).

## Daftar File di Paket Ini
- `index.html` : Antarmuka utama siswa & panel wali kelas
- `app.js` : Logika game 7 mata pelajaran, validasi ID siswa, analisis soal, & sinkronisasi Firebase
- `manifest.json` : Konfigurasi PWA (instal di layar utama HP)
- `sw.js` : Service Worker untuk akses offline
- `.nojekyll` : File wajib GitHub Pages agar seluruh aset dimuat tanpa kendala
- `README.md` : Panduan pemasangan

## Langkah Upload ke GitHub Pages
1. Ekstrak file ZIP ini ke dalam satu folder.
2. Buat repositori baru di GitHub (contoh: `arena-belajar-kelas4`) dengan status **Public**.
3. Klik **uploading an existing file**, lalu pilih **semua file** di dalam folder (`index.html`, `app.js`, `manifest.json`, `sw.js`, `.nojekyll`, `README.md`) dan klik **Commit changes**.
4. Buka tab **Settings** → menu **Pages** → pada bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu ±1–2 menit hingga muncul tautan resmi `https://username.github.io/arena-belajar-kelas4/`.

## Akun Uji Coba
- **Akun Guru**: Username `hendri` | Password `4321`
- **ID Siswa**: `B4-001` s.d. `B4-010`
- **Kode Misi (PR)**: `IPAS-401` atau `MTK-401`
