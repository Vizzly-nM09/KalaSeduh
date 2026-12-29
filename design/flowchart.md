# KalaSeduh: App Flow

Mermaid source for the KalaSeduh flowcharts. GitHub renders the diagrams below.

## Navigation and read flow

```mermaid
flowchart TD
  Start([Start: Buka Aplikasi]) --> Splash[Splash Screen<br/>Mark + Wordmark + Tagline]
  Splash --> Home[Tab Home:<br/>Daftar Racikan Kopi]

  Home --> Action{Pilih aksi pengguna?}
  Action -->|Cari / filter| InputFilter[/Input kata kunci<br/>dan kategori kopi/]
  InputFilter --> FilterFound{Hasil ditemukan?}
  FilterFound -->|Ya| ShowFilter[Tampilkan racikan<br/>sesuai filter]
  FilterFound -->|Tidak| EmptyFilter[Empty state racikan<br/>+ tombol Reset Pencarian]
  EmptyFilter -->|Reset pencarian| Home
  ShowFilter -->|Reset / hapus filter| Home
  ShowFilter -->|Klik racikan| RecipeDetail[Detail Racikan]
  Action -->|Klik racikan| RecipeDetail
  RecipeDetail -->|Kembali| Home
  RecipeDetail -->|ID tidak valid| NotFoundRecipe[Racikan tidak ditemukan<br/>+ tombol Kembali ke Daftar]
  NotFoundRecipe -->|Kembali| Home

  Action -->|Pindah tab| Glossary[Tab Kamus:<br/>Daftar Istilah Kopi]
  Glossary --> GlossaryAction{Pilih aksi di kamus?}
  GlossaryAction -->|Cari istilah| InputTerm[/Input istilah kopi/]
  InputTerm --> TermFound{Istilah ditemukan?}
  TermFound -->|Ya| ShowTerm[Tampilkan istilah<br/>sesuai pencarian]
  TermFound -->|Tidak| EmptyTerm[Empty state istilah<br/>+ tombol Reset Pencarian]
  EmptyTerm -->|Reset pencarian| Glossary
  ShowTerm -->|Reset pencarian| Glossary
  ShowTerm -->|Klik istilah| GlossaryDetail[Detail Istilah]
  GlossaryAction -->|Klik istilah| GlossaryDetail
  GlossaryDetail -->|Kembali| Glossary
  GlossaryDetail -->|ID tidak valid| NotFoundGlossary[Istilah tidak ditemukan<br/>+ tombol Kembali ke Kamus]
  NotFoundGlossary -->|Kembali| Glossary
  GlossaryAction -->|Pindah tab| Home
  GlossaryDetail -->|Pindah tab| Home

  Home -->|Tutup aplikasi dari OS| End([End: Aplikasi ditutup])

  classDef terminator fill:#2C1E16,stroke:#2C1E16,color:#FAF7F2,font-weight:bold;
  classDef process fill:#FFFFFF,stroke:#2C1E16,stroke-width:1.5px,color:#2C1E16;
  classDef decision fill:#EFECE6,stroke:#C86D3B,stroke-width:2px,color:#2C1E16,font-weight:bold;
  classDef io fill:#FAF7F2,stroke:#C86D3B,stroke-width:1.5px,color:#2C1E16;

  class Start,End terminator;
  class Splash,Home,RecipeDetail,Glossary,GlossaryDetail,ShowFilter,ShowTerm,EmptyFilter,EmptyTerm,NotFoundRecipe,NotFoundGlossary process;
  class Action,GlossaryAction,FilterFound,TermFound decision;
  class InputFilter,InputTerm io;
```

## Create, update, and delete flow: racikan

```mermaid
flowchart TD
  Home[Tab Home:<br/>Daftar Racikan Kopi] -->|Tombol Tambah Racikan| CreateForm[Form Tambah Racikan]
  CreateForm -->|Simpan valid| SaveCreate[Simpan data dan foto opsional<br/>ke AsyncStorage]
  SaveCreate --> Home
  CreateForm -->|Batal| Home

  Home -->|Klik racikan| Detail[Detail Racikan]
  Detail -->|Ikon edit| EditForm[Form Edit Racikan]
  EditForm -->|Simpan valid| SaveEdit[Simpan perubahan<br/>ke AsyncStorage]
  SaveEdit --> Detail
  EditForm -->|Batal| Detail

  Detail -->|Ikon hapus| Confirm{Hapus racikan?}
  Confirm -->|Batal| Detail
  Confirm -->|Hapus| Delete[Hapus data dan foto pengguna<br/>dari penyimpanan lokal]
  Delete --> Home

  classDef process fill:#FFFFFF,stroke:#2C1E16,stroke-width:1.5px,color:#2C1E16;
  classDef decision fill:#EFECE6,stroke:#C86D3B,stroke-width:2px,color:#2C1E16,font-weight:bold;
  classDef create fill:#E6F4F1,stroke:#0F766E,color:#0F172A;
  classDef update fill:#FEF3C7,stroke:#B45309,color:#0F172A;
  classDef delete fill:#FEE2E2,stroke:#B91C1C,color:#0F172A;

  class Home,Detail,SaveCreate,SaveEdit process;
  class Confirm decision;
  class CreateForm,SaveCreate create;
  class EditForm,SaveEdit update;
  class Confirm,Delete delete;
```

## Create, update, and delete flow: istilah

```mermaid
flowchart TD
  Glossary[Tab Kamus:<br/>Daftar Istilah Kopi] -->|Tombol Tambah Istilah| CreateForm[Form Tambah Istilah]
  CreateForm -->|Simpan valid| SaveCreate[Simpan ke AsyncStorage]
  SaveCreate --> Glossary
  CreateForm -->|Batal| Glossary

  Glossary -->|Klik istilah| Detail[Detail Istilah]
  Detail -->|Ikon edit| EditForm[Form Edit Istilah]
  EditForm -->|Simpan valid| SaveEdit[Simpan perubahan<br/>ke AsyncStorage]
  SaveEdit --> Detail
  EditForm -->|Batal| Detail

  Detail -->|Ikon hapus| Confirm{Hapus istilah?}
  Confirm -->|Batal| Detail
  Confirm -->|Hapus| Delete[Hapus dari penyimpanan lokal]
  Delete --> Glossary

  classDef process fill:#FFFFFF,stroke:#2C1E16,stroke-width:1.5px,color:#2C1E16;
  classDef decision fill:#EFECE6,stroke:#C86D3B,stroke-width:2px,color:#2C1E16,font-weight:bold;
  classDef create fill:#E6F4F1,stroke:#0F766E,color:#0F172A;
  classDef update fill:#FEF3C7,stroke:#B45309,color:#0F172A;
  classDef delete fill:#FEE2E2,stroke:#B91C1C,color:#0F172A;

  class Glossary,Detail,SaveCreate,SaveEdit process;
  class Confirm decision;
  class CreateForm,SaveCreate create;
  class EditForm,SaveEdit update;
  class Confirm,Delete delete;
```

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
