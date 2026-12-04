# User Flow & Flowchart: KalaSeduh

Dokumen ini memetakan alur navigasi dan CRUD lokal pada aplikasi **KalaSeduh**. Data disimpan di perangkat dan tidak dikirim ke server.

## 1. Diagram Flowchart (Mermaid)

```mermaid
flowchart TD
    Start([Start: Buka Aplikasi]) --> Splash[Splash Screen<br/>Mark + Wordmark + Tagline]
    Splash --> Home[Halaman Utama:<br/>Daftar Racikan - Tab 1]

    Home --> Action{Pilih Aksi<br/>Pengguna?}

    %% Cari / filter
    Action -->|Cari / Filter| InputFilter[/Input Kata Kunci &<br/>Pilih Kategori/]
    InputFilter --> FilterFound{Hasil<br/>Ditemukan?}
    FilterFound -->|Ya| ShowFilter[Tampilkan Hasil Filter]
    FilterFound -->|Tidak| EmptyFilter[Tampilan Kosong<br/>+ Tombol Reset]
    EmptyFilter -->|Reset Pencarian| Home
    ShowFilter -->|Reset / Hapus Filter| Home
    ShowFilter -->|Klik Resep| Detail

    %% Racikan
    Action -->|Klik Resep| Detail[Halaman Detail Racikan]
    Action -->|Tambah Racikan| RecipeForm[Form Racikan<br/>Tambah / Edit]
    Detail --> DetailAction{Tindakan?}
    DetailAction -->|Edit| RecipeForm
    DetailAction -->|Hapus| DeleteRecipeConfirm{Hapus<br/>Racikan?}
    DeleteRecipeConfirm -->|Ya| DeleteRecipe[Hapus dari Penyimpanan Lokal]
    DeleteRecipe --> Home
    DeleteRecipeConfirm -->|Batal| Detail
    RecipeForm -->|Simpan| SaveRecipe[Simpan ke AsyncStorage]
    SaveRecipe --> Home
    RecipeForm -->|Batal| Home
    Detail -->|Deep Link| Detail
    Detail -->|ID tidak valid| NotFoundRecipe[Racikan Tidak Ditemukan<br/>+ Kembali ke Daftar]
    NotFoundRecipe -->|Kembali| Home

    %% Kamus
    Action -->|Pindah Tab| Glossary[Halaman Kamus Kopi<br/>Tab 2]
    Glossary --> GlossaryAction{Pilih Aksi<br/>Kamus?}
    GlossaryAction -->|Tambah Istilah| GlossaryForm[Form Istilah<br/>Tambah / Edit]
    GlossaryAction -->|Klik Istilah| GlossaryDetail[Halaman Detail Istilah]
    GlossaryAction -->|Cari Istilah| InputTerm[/Input Istilah Kopi/]
    InputTerm --> TermFound{Istilah<br/>Ditemukan?}
    TermFound -->|Ya| ShowTerm[Tampilkan Penjelasan Istilah]
    TermFound -->|Tidak| EmptyTerm[Tampilan Kosong<br/>+ Tombol Reset]
    EmptyTerm -->|Reset Pencarian| Glossary
    ShowTerm -->|Reset Pencarian| Glossary

    GlossaryDetail --> GlossaryDetailAction{Tindakan?}
    GlossaryDetailAction -->|Edit| GlossaryForm
    GlossaryDetailAction -->|Hapus| DeleteGlossaryConfirm{Hapus<br/>Istilah?}
    DeleteGlossaryConfirm -->|Ya| DeleteGlossary[Hapus dari Penyimpanan Lokal]
    DeleteGlossary --> Glossary
    DeleteGlossaryConfirm -->|Batal| GlossaryDetail
    GlossaryForm -->|Simpan| SaveGlossary[Simpan ke AsyncStorage]
    SaveGlossary --> Glossary
    GlossaryForm -->|Batal| Glossary
    GlossaryDetail -->|ID tidak valid| NotFoundGlossary[Istilah Tidak Ditemukan<br/>+ Kembali ke Kamus]
    NotFoundGlossary -->|Kembali| Glossary

    GlossaryAction -->|Pindah Tab Home| Home
    GlossaryDetailAction -->|Pindah Tab Home| Home

    %% Aksi OS
    Home -->|Tutup aplikasi dari OS| End([End: Aplikasi Ditutup])

    %% Styling Nuansa KalaSeduh
    classDef terminator fill:#2C1E16,stroke:#2C1E16,color:#FAF7F2,font-weight:bold;
    classDef process fill:#FFFFFF,stroke:#2C1E16,stroke-width:1.5px,color:#2C1E16;
    classDef decision fill:#EFECE6,stroke:#C86D3B,stroke-width:2px,color:#2C1E16,font-weight:bold;
    classDef io fill:#FAF7F2,stroke:#C86D3B,stroke-width:1.5px,color:#2C1E16;

    class Start,End terminator;
    class Splash,Home,ShowFilter,Detail,RecipeForm,Glossary,ShowTerm,GlossaryDetail,GlossaryForm,EmptyFilter,EmptyTerm,NotFoundRecipe,NotFoundGlossary,DeleteRecipe,DeleteGlossary,SaveRecipe,SaveGlossary process;
    class Action,DetailAction,DeleteRecipeConfirm,GlossaryAction,GlossaryDetailAction,DeleteGlossaryConfirm,FilterFound,TermFound decision;
    class InputFilter,InputTerm io;
```

## 2. Keterangan Simbol & Alur

| Simbol | Representasi | Keterangan |
| :--- | :--- | :--- |
| **Kapsul (`([...])`)** | Terminator | Titik mulai dan akhir aplikasi. |
| **Persegi Panjang (`[...]`)** | Process / Screen | Layar, form, atau aksi penyimpanan lokal. |
| **Belah Ketupat (`{...}`)** | Decision | Percabangan aksi pengguna. |
| **Jajar Genjang (`[/.../]`)** | Input / Output | Input pencarian atau kategori. |

## 3. Catatan Arsitektur Alur

- **CRUD lokal:** Racikan dan istilah dapat ditambah, diedit, dan dihapus. Semua perubahan ditulis ke AsyncStorage.
- **Seed data:** Data awal tersedia saat pertama dibuka. Setelah itu data dapat diedit atau dihapus dan tidak di-seed ulang.
- **Foto:** Foto racikan opsional. Foto pengguna disimpan di document directory; jika tidak ada, tampilkan placeholder.
- **Tanpa autentikasi:** Tidak ada Login/Register atau sinkronisasi.
- **Tombol kembali:** Detail, form, dan not-found memakai fallback ke daftar/kamus jika tidak ada history (deep link atau refresh web).
- **Empty state:** Pencarian kosong menampilkan reset; data kosong menampilkan aksi tambah.
- **Konfirmasi hapus:** Hapus racikan dan istilah memakai dialog native.
- **State pencarian:** Tetap tersimpan saat pengguna membuka detail atau berpindah tab.
- **Web:** CRUD teks berjalan di client. Upload foto hanya tersedia di mobile. Direct link ke item buatan pengguna memerlukan SPA fallback.
