# Anime Watchlist Manager
Anime Watchlist Manager adalah aplikasi web sederhana yang dibuat menggunakan HTML, CSS, dan Vanilla JavaScript. Aplikasi ini bertujuan untuk membantu pengguna mengelola daftar anime yang ingin ditonton, sedang ditonton, sudah selesai ditonton, atau tidak dilanjutkan.

## Fitur Aplikasi
- Menambahkan anime baru ke dalam daftar tontonan.
- Mengedit informasi anime yang sudah ditambahkan.
- Menghapus anime dari daftar tontonan.
- Menampilkan daftar anime secara dinamis menggunakan DOM Manipulation.
- Melakukan validasi data sebelum menyimpan anime.
- Mensimulasikan proses penyimpanan data secara asynchronous menggunakan Promise dan Async/Await.
- Mengelola data anime menggunakan array of objects.

## Teknologi yang Digunakan
- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)
- JavaScript ES Modules
- DOM Manipulation
- Promise dan Async/Await

## Struktur Folder
```text
TPM_BE_MiniProject1_Andre_B30/
│
├── index.html
├── css/
│   └── style.css
│
├── src/
│   ├── app.js
│   ├── data/
│   │   └── state.js
│   ├── ui/
│   │   └── render.js
│   └── utils/
│       ├── helpers.js
│       └── asyncSim.js
│
├── .gitignore
├── package.json
└── README.md
```

## Cara Menjalankan Aplikasi
1. Unduh atau clone repository ini.
2. Buka folder proyek menggunakan Visual Studio Code.
3. Pastikan ekstensi Live Server sudah terpasang.
4. Buka file `index.html`.
5. Klik kanan pada file tersebut.
6. Pilih **Open with Live Server**.
7. Aplikasi akan terbuka melalui browser.

## Cara Menggunakan Aplikasi
1. Masukkan judul anime pada kolom yang tersedia.
2. Pilih genre anime.
3. Masukkan jumlah episode.
4. Pilih status tontonan anime.
5. Klik tombol **Tambah Anime** untuk menambahkan anime ke daftar.
6. Klik tombol **Edit** untuk mengubah informasi anime.
7. Klik tombol **Delete** untuk menghapus anime dari daftar.

## Pengelolaan Data
Aplikasi ini menggunakan array of objects untuk menyimpan dan mengelola data anime. Data dikelola sementara di dalam memori aplikasi. Oleh karena itu, data akan kembali kosong ketika halaman browser di-refresh.

