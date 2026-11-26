# User Flow & Flowchart: KalaSeduh

Dokumen ini memetakan alur navigasi dan interaksi pengguna pada aplikasi statis **KalaSeduh**.

## 1. Diagram Flowchart (Mermaid)

```mermaid
flowchart TD
    Start([Start: Buka Aplikasi]) --> Splash[Splash Screen<br/>Mark + Wordmark + Tagline]
    Splash --> Home[Halaman Utama:<br/>Daftar Racikan - Tab 1]

    Home --> Action{Pilih Aksi<br/>Pengguna?}

    %% Cabang 1: Cari / Filter
    Action -->|Cari / Filter| InputFilter[/Input Kata Kunci &<br/>Pilih Kategori/]
    InputFilter --> FilterFound{Hasil<br/>Ditemukan?}
    FilterFound -->|Ya| ShowFilter[Tampilkan Hasil Filter]
    FilterFound -->|Tidak| EmptyFilter[Tampilan Kosong<br/>+ Tombol Reset]
    EmptyFilter -->|Reset Pencarian| Home
    ShowFilter -->|Reset / Hapus Filter| Home
    ShowFilter -->|Klik Resep| Detail

    %% Cabang 2: Lihat Detail Resep
    Action -->|Klik Resep| Detail[Halaman Detail Racikan<br/>Takaran & Langkah Seduh]
    Action -->|Deep Link| Detail
    Detail --> BackToList{Kembali ke<br/>Daftar?}
    BackToList -->|Ya| Home
    BackToList -->|Tidak| Detail
    Detail -->|ID tidak valid| NotFound[Racikan Tidak Ditemukan<br/>+ Kembali ke Daftar]
    NotFound -->|Kembali| Home

    %% Cabang 3: Kamus Kopi
    Action -->|Pindah Tab| Glossary[Halaman Kamus Kopi<br/>Tab 2]
    Glossary --> SearchTerm{Cari Istilah?}
    SearchTerm -->|Tidak| Glossary
    SearchTerm -->|Ya| InputTerm[/Input Istilah Kopi/]
    InputTerm --> TermFound{Istilah<br/>Ditemukan?}
    TermFound -->|Ya| ShowTerm[Tampilkan Penjelasan Istilah]
    TermFound -->|Tidak| EmptyTerm[Tampilan Kosong<br/>+ Tombol Reset]
    EmptyTerm -->|Reset Pencarian| Glossary
    ShowTerm -->|Reset Pencarian| Glossary
    ShowTerm -->|Pindah Tab Home| Home
    Glossary -->|Pindah Tab Home| Home

    %% Aksi OS, bukan tombol in-app
    Home -->|Tutup aplikasi dari OS| End([End: Aplikasi Ditutup])

    %% Styling Nuansa KalaSeduh
    classDef terminator fill:#2C1E16,stroke:#2C1E16,color:#FAF7F2,font-weight:bold;
    classDef process fill:#FFFFFF,stroke:#2C1E16,stroke-width:1.5px,color:#2C1E16;
    classDef decision fill:#EFECE6,stroke:#C86D3B,stroke-width:2px,color:#2C1E16,font-weight:bold;
    classDef io fill:#FAF7F2,stroke:#C86D3B,stroke-width:1.5px,color:#2C1E16;

    class Start,End terminator;
    class Splash,Home,ShowFilter,Detail,Glossary,ShowTerm,EmptyFilter,EmptyTerm,NotFound process;
    class Action,BackToList,SearchTerm,FilterFound,TermFound decision;
    class InputFilter,InputTerm io;
```

## 2. Keterangan Simbol & Alur

| Simbol | Representasi | Keterangan Alur di KalaSeduh |
| :--- | :--- | :--- |
| **Kapsul (`([...])`)** | Terminator | Titik mulai saat aplikasi dibuka dan titik akhir saat aplikasi ditutup dari OS. |
| **Persegi Panjang (`[...]`)** | Process / Screen | Layar yang ditampilkan (`Splash`, `Home`, `Detail`, `Kamus`, dan hasil pencarian). |
| **Belah Ketupat (`{...}`)** | Decision | Titik percabangan interaksi pengguna. |
| **Jajar Genjang (`[/.../]`)** | Input / Output | Aksi pengguna memasukkan kata kunci atau memilih kategori filter. |

## 3. Catatan Arsitektur Alur

- **Poros navigasi tunggal:** Semua cabang fitur bermuara kembali ke **Halaman Utama (Daftar Racikan)** sehingga tidak ada jalan buntu di dalam aplikasi.
- **Tanpa autentikasi:** Karena 100% statis dan read-only, splash langsung menuju halaman utama tanpa layar Login atau Register.
- **Tombol kembali:** Dari halaman detail, pengguna kembali ke daftar. Jika detail dibuka lewat deep link atau refresh web, tombol kembali memakai fallback ke daftar karena tidak ada history.
- **Empty state:** Pencarian atau filter yang tidak menemukan hasil menampilkan layar kosong dengan tombol reset di tab **Racikan** dan **Kamus**.
- **State pencarian:** Saat kembali dari halaman detail, kata kunci dan kategori yang aktif tetap tersimpan karena layar tab tetap ter-mount.
- **ID tidak valid:** Detail racikan menampilkan empty state dengan tombol "Kembali ke Daftar", bukan layar kosong tanpa aksi.
- **Tutup aplikasi:** Aplikasi ditutup melalui OS, bukan melalui tombol di dalam UI.
- **Styling diagram:** Palet `classDef` mengikuti design system KalaSeduh (`#2C1E16`, `#FAF7F2`, `#EFECE6`, `#C86D3B`).
