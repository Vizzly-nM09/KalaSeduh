# User Flow dan Flowchart: KalaSeduh

Flowchart utama ada di [design/flowchart.md](../design/flowchart.md). GitHub merender diagram Mermaid di halaman tersebut. Dokumen ini menyimpan keterangan simbol dan catatan arsitektur alur.

## Keterangan simbol

| Simbol | Representasi | Keterangan |
| :--- | :--- | :--- |
| Kapsul (`([...])`) | Terminator | Titik mulai dan akhir aplikasi. |
| Persegi panjang (`[...]`) | Process / Screen | Layar, form, atau aksi penyimpanan lokal. |
| Belah ketupat (`{...}`) | Decision | Percabangan aksi pengguna. |
| Jajar genjang (`[/.../]`) | Input / Output | Input pencarian atau kategori. |

## Catatan arsitektur alur

- CRUD lokal: racikan dan istilah dapat ditambah, diedit, dan dihapus. Semua perubahan ditulis ke AsyncStorage.
- Seed data: data awal tersedia saat pertama dibuka. Setelah itu data dapat diedit atau dihapus dan tidak di-seed ulang.
- Foto: foto racikan opsional. Foto pengguna disimpan di document directory; jika tidak ada, tampilkan placeholder.
- Tanpa autentikasi: tidak ada Login, Register, atau sinkronisasi.
- Tombol kembali: detail, form, dan not-found memakai fallback ke daftar atau kamus jika tidak ada history (deep link atau refresh web).
- Empty state: pencarian kosong menampilkan reset; data kosong menampilkan aksi tambah.
- Konfirmasi hapus: hapus racikan dan istilah memakai dialog native.
- State pencarian: tetap tersimpan saat pengguna membuka detail atau berpindah tab.
- Web: CRUD teks berjalan di client. Upload foto hanya tersedia di mobile. Direct link ke item buatan pengguna memerlukan SPA fallback.
