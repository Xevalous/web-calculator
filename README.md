# Web Calculator

Aplikasi kalkulator web sederhana yang saya buat secara otodidak menggunakan HTML, Tailwind CSS, dan JavaScript.

## Fitur

- Operasi aritmetika dasar (`+`, `-`, `×`, `÷`)
- Perhitungan persentase (`%`)
- Tombol reset tampilan (`C`)
- Tata letak responsif untuk desktop maupun layar kecil

## Teknologi

- HTML5
- Tailwind CSS v2
- Vanilla JavaScript

## Cara Menjalankan

File CSS hasil build sudah tersedia di `public/css/min.style.css`, sehingga aplikasi bisa langsung dibuka dengan membuka `index.html` di browser.

Jika ingin memodifikasi tampilan dan membangun ulang CSS dari `src/css/tailwind.style.css`:

```bash
npm install
npm run build
```

## Struktur Direktori

```text
web-calculator/
├── .gitignore
├── LICENSE
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── public/
│   ├── css/
│   │   └── min.style.css
│   └── js/
│       └── script.js
└── src/
    └── css/
        └── tailwind.style.css
```

## Lisensi

Proyek ini menggunakan lisensi MIT. Lihat berkas [LICENSE](LICENSE) untuk detail lengkap.
