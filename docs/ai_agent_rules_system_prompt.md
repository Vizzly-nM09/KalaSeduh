# AI Agent Rules & Context Instructions

Gunakan file ini bersama `AGENTS.md` di root repo sebagai aturan kerja saat berkolaborasi dengan agen coding pada proyek **KalaSeduh**.

## 1. Konteks Proyek

KalaSeduh adalah aplikasi mobile **100% statis dan offline** berupa panduan racikan kopi dan kamus istilah kopi. Aplikasi bersifat read-only: tidak ada akun, backend, database, REST API, atau fitur tambah/edit/hapus racikan. Dibangun dengan React Native, Expo SDK 57, Expo Router, dan TypeScript strict.

## 2. Referensi Wajib

Sebelum menulis atau mengubah kode, rujuk:

1. `AGENTS.md` untuk aturan kerja agen dan stack baseline.
2. `docs/project_architecture_data_schema.md` untuk struktur folder, skema TypeScript, dan logika filter.
3. `docs/design_system_ui_ux_blueprint.md` untuk palet warna, tipografi, dan komponen.
4. `docs/screen_layouts_wireframe_blueprint.md` untuk tata letak dan edge case.
5. `docs/development_roadmap_ai_instructions.md` untuk status dan urutan verifikasi.
6. `docs/user_flow_flowchart_diagram.md` untuk alur navigasi.

## 3. Aturan Ketat Penulisan Kode

- **Tanpa Backend/Auth:** Jangan membuat layar Login/Register, database online, atau konfigurasi API eksternal.
- **Read-only:** Jangan menambahkan form tambah/edit/hapus racikan.
- **Pemisahan Data & UI:** Jangan menulis teks resep atau istilah kamus secara hardcode di layar. Ambil dari `src/data/recipes.ts` dan `src/data/glossary.ts`.
- **Design Tokens:** Jangan menulis warna Hex mentah di layar atau komponen. Impor dari `src/constants/theme.ts`.
- **Komponen Modular:** Pecah elemen berulang ke `src/components/` dan ekspor lewat `src/components/index.ts`.
- **Expo Router:** Semua navigasi memakai file-based routing di `src/app/`. Jangan menambahkan React Navigation manual atau `App.tsx`.
- **Aset Lokal:** Semua gambar racikan berada di `assets/images/recipes/` dan diimpor dengan `require()`. Tidak ada URL remote.
- **Expo Go Compatible:** Pastikan library yang dipakai kompatibel dengan Expo Go tanpa custom native build.
- **TypeScript Strict:** Hindari `any`. Gunakan `ImageSourcePropType` untuk gambar lokal.
- **Aksesibilitas:** Target sentuh minimal 44x44 pt, kontras WCAG AA, label untuk tombol ikon, dan empty state pada setiap layar data.
- **Copy Hygiene:** Hindari em dash, klaim statistik palsu, dan testimoni fiktif.

## 4. Perintah Verifikasi

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
npx expo export --platform android
npx expo export --platform web
```

## 5. Aset dan Lisensi

Ikon dan splash adalah aset KalaSeduh. Foto racikan dilisensikan untuk proyek ini dan tidak tercakup lisensi MIT. Lihat `ASSETS.md`, `LICENSE`, dan `NOTICE`.
