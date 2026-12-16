# AI Agent Rules & Context Instructions

Gunakan file ini bersama `AGENTS.md` di root repo sebagai aturan kerja saat berkolaborasi dengan agen coding pada proyek **KalaSeduh**.

## 1. Konteks Proyek

KalaSeduh adalah aplikasi mobile **100% offline** berupa panduan racikan kopi dan kamus istilah kopi. Pengguna dapat menambah, mengedit, dan menghapus racikan serta istilah secara lokal. Tidak ada akun, backend, database online, REST API, atau sinkronisasi. Data disimpan di AsyncStorage dan foto pengguna disimpan di document directory perangkat.

## 2. Referensi Wajib

Sebelum menulis atau mengubah kode, rujuk:

1. `AGENTS.md` untuk aturan kerja agen dan stack baseline.
2. `docs/project_architecture_data_schema.md` untuk struktur folder, skema TypeScript, penyimpanan lokal, dan logika filter.
3. `docs/design_system_ui_ux_blueprint.md` untuk palet warna, tipografi, komponen, dan motion.
4. `docs/screen_layouts_wireframe_blueprint.md` untuk tata letak dan edge case.
5. `docs/development_roadmap_ai_instructions.md` untuk status dan urutan verifikasi.
6. `docs/user_flow_flowchart_diagram.md` untuk alur navigasi dan CRUD.

## 3. Aturan Ketat Penulisan Kode

- **Tanpa Backend/Auth/Network:** Jangan membuat layar Login/Register, database online, REST client, atau konfigurasi API eksternal.
- **Penyimpanan Lokal:** Data pengguna dibaca dan ditulis lewat `src/providers/AppDataProvider.tsx` dan `src/storage/`. Jangan menulis AsyncStorage langsung dari layar.
- **Pemisahan Data:** Data seed berada di `src/data/recipes.ts` dan `src/data/glossary.ts`. Konten pengguna tidak boleh di-hardcode di layar.
- **Design Tokens:** Jangan menulis warna Hex mentah di layar atau komponen. Impor dari `src/constants/theme.ts`.
- **Komponen Modular:** Pecah elemen berulang ke `src/components/` dan ekspor lewat `src/components/index.ts`.
- **Expo Router:** Semua navigasi memakai file-based routing di `src/app/`. Jangan menambahkan React Navigation manual atau `App.tsx`.
- **Aset Lokal:** Semua gambar racikan berada di `assets/images/recipes/` dan diimpor dengan `require()`. Tidak ada URL remote.
- **Expo Go Compatible:** Pastikan library yang dipakai kompatibel dengan Expo Go tanpa custom native build.
- **TypeScript Strict:** Hindari `any`. Gunakan `ImageSourcePropType` untuk gambar lokal.
- **Aksesibilitas:** Target sentuh minimal 44x44 pt, kontras WCAG AA, label untuk tombol ikon, loading state, empty state, dan error state.
- **Copy Hygiene:** Hindari em dash, statistik palsu, dan testimoni fiktif.

## 4. Perintah Verifikasi

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
npx expo export --platform android
npx expo export --platform web
```

## 5. Aset dan Lisensi

Ikon, splash, favicon, dan placeholder adalah aset KalaSeduh. Foto racikan dilisensikan untuk proyek ini dan tidak tercakup lisensi MIT. Lihat `ASSETS.md`, `LICENSE`, dan `NOTICE`.
