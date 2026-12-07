# DT Youth Festival 2027 — website

Situs statis (HTML + CSS + JavaScript murni). Tanpa build, tanpa dependensi.

## Menjalankan
Buka `index.html` di browser, atau jalankan server lokal:
`python3 -m http.server 8000` lalu buka http://localhost:8000
Font Fredoka & Nunito dimuat dari Google Fonts (ada fallback jika offline).

## Mengisi data resmi
Edit **`js/data.js`** saja:
- `registration.url` — link pendaftaran (tombol otomatis aktif saat diisi)
- `registration.qr` — path gambar QR, mis. `assets/qr.png`
- `registration.requirements` — daftar persyaratan
- `competitions` — daftar lomba `{name, level, schedule, note}`
- `contacts`, `email` — ganti placeholder dengan kontak resmi
Tanggal acara: ubah teks `XX–XX Januari 2027` di `index.html` (bagian `#acara`).

## Warna brand (css/style.css, `:root`)
Yellow `#F8AB00`, Navy `#001B36`, Blue `#007DD9`, Green `#74A703`; putih sebagai netral.

## Struktur
`index.html` · `css/style.css` · `js/main.js` · `js/data.js` · `assets/logo.png`
