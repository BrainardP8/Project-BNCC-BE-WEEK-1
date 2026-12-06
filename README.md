# FindIt - Lost & Found Hub

Aplikasi web interaktif sederhana untuk mencatat, mencari, mengubah, dan menghapus laporan barang hilang/temuan. Proyek ini dibuat dengan **HTML + Vanilla JavaScript (ES Modules)** tanpa framework backend.

## Fitur Utama
- Form input laporan dengan validasi dasar (text, select, date, number, email, checkbox)
- Daftar laporan dinamis (DOM manipulation, tanpa `innerHTML` dari input user)
- Manajemen data in-memory: tambah, edit, hapus
- Filter berdasarkan jenis laporan dan pencarian kata kunci
- Simulasi proses asynchronous (`Promise` + `setTimeout` + `async/await`) untuk load/simpan/hapus
- Penanganan error sederhana dengan `try...catch`

## Struktur Proyek
```text
.
├── index.html
├── css/
│   └── style.css
├── src/
│   ├── app.js            # Entry point, event handler, orchestration
│   ├── data/
│   │   └── state.js      # State/data manager (CRUD in-memory)
│   ├── ui/
│   │   └── render.js     # Render DOM & manipulasi tampilan
│   └── utils/
│       ├── asyncSim.js   # Simulasi async (Promise + delay)
│       └── helpers.js    # Validasi, filter, statistik, formatter
└── package.json
```

## Cara Menjalankan (Local Static Server)
Karena proyek ini memakai ES Modules, jalankan lewat server statis (bukan buka file langsung).

### Opsi 1: VS Code Live Server
1. Buka folder proyek di VS Code
2. Klik kanan `index.html`
3. Pilih **Open with Live Server**

### Opsi 2: NPM (serve)
```bash
npm run start
```
Lalu buka URL yang ditampilkan di terminal.

## Catatan Teknis
- Data disimpan sementara di memori (array of objects), sehingga akan reset saat halaman direfresh.
- Tidak menggunakan Express.js / backend.
- Rendering tabel menggunakan `createElement`, `textContent`, dan `append` untuk menghindari XSS dari input pengguna.
