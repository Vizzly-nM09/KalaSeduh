# Development Roadmap & AI Agent Guidelines

Panduan pengerjaan KalaSeduh di atas template Expo Router yang sudah ada. Lima fase di bawah ini menggantikan alur `create-expo-app` karena proyek sudah memiliki pondasi Expo SDK 57, TypeScript, dan Expo Router.

**Status saat ini:** Fase 1 sampai Fase 4 selesai. Fase 5 sudah diimplementasikan, tetapi uji perangkat fisik dan build rilis belum dilakukan.

---

## 1. Aturan Penting untuk AI Agent

1. **100% Static & Offline:** Jangan menambahkan konfigurasi backend, Firebase, Supabase, REST API, atau layar Login/Register.
2. **Read-only:** Aplikasi hanya menampilkan data. Tidak ada fitur tambah, edit, atau hapus racikan.
3. **Jangan Hardcode Konten di UI:** Semua teks resep dan kamus kopi diambil dari `src/data/recipes.ts` dan `src/data/glossary.ts`.
4. **Konsistensi Visual:** Selalu impor warna, tipografi, spacing, dan radius dari `src/constants/theme.ts` sesuai `docs/design_system_ui_ux_blueprint.md`.
5. **Type Safety:** Gunakan TypeScript secara ketat berdasarkan `src/types/index.ts`. Hindari `any`.
6. **Expo Router:** Semua navigasi memakai file-based routing di `src/app/`. Jangan menambahkan React Navigation manual atau `App.tsx`.
7. **Aset Lokal:** Semua gambar racikan disimpan di `assets/images/recipes/` dan diimpor dengan `require()`. Tidak ada URL gambar remote.
8. **Expo Go Compatible:** Hindari native module yang memerlukan custom dev build.

---

## 2. Tahapan Pengerjaan

### Fase 1: Bersihkan Template & Rebranding

- [x] Ubah `name`, `slug`, dan `scheme` di `app.json` dan `package.json` menjadi `KalaSeduh` / `kalaseduh`.
- [x] Ubah konfigurasi splash screen: background `#FAF7F2` dan aset mark KalaSeduh.
- [x] Ganti ikon aplikasi, ikon adaptive Android, ikon monochrome, splash, dan favicon dengan aset KalaSeduh.
- [x] Hapus layar demo dan data demo dari template.
- [x] Hapus komponen UI demo yang tidak dipakai KalaSeduh.
- [x] Hapus dependensi demo yang tidak terpakai.
- [x] Install font `expo-font`, `@expo-google-fonts/lora`, dan `@expo-google-fonts/plus-jakarta-sans`.
- [x] Verifikasi: `npx tsc --noEmit` lolos.

### Fase 2: Tema, Tipe, Data, dan Aset

- [x] Buat `src/constants/theme.ts` berisi palet warna, skala tipografi, spacing, dan border radius. Gantikan `src/constants/colors.ts`.
- [x] Buat `src/types/index.ts` berisi `RecipeCategory`, `Ingredient`, `RecipeSpecs`, `Recipe`, `GlossaryCategory`, dan `GlossaryItem`.
- [x] Pindahkan data statis ke `src/data/recipes.ts` dan `src/data/glossary.ts`.
- [x] Ganti seluruh URL Unsplash dengan aset lokal di `assets/images/recipes/` menggunakan `require()`.
- [x] Hapus folder `data/` setelah migrasi selesai.
- [x] Verifikasi: tidak ada `any`, `npx tsc --noEmit` lolos, dan tidak ada URL gambar remote.

### Fase 3: Komponen Modular

- [x] `src/components/SearchInput.tsx`: input pencarian dengan ikon dan tombol clear.
- [x] `src/components/CategoryPill.tsx`: chip filter kategori.
- [x] `src/components/RecipeCard.tsx`: kartu racikan untuk daftar utama.
- [x] `src/components/IngredientRow.tsx`: baris nama bahan dan takaran.
- [x] `src/components/StepItem.tsx`: langkah bernomor.
- [x] `src/components/GlossaryCard.tsx`: kartu istilah kamus.
- [x] `src/components/EmptyState.tsx`: tampilan kosong dengan tombol reset.
- [x] Verifikasi: setiap komponen lolos typecheck.

### Fase 4: Layar & Navigasi Expo Router

- [x] Buat `src/app/_layout.tsx`: root stack, pemuatan font, splash screen, dan status bar.
- [x] Buat `src/app/(tabs)/_layout.tsx`: bottom tab dengan dua tab, **Racikan** dan **Kamus**.
- [x] Buat `src/app/(tabs)/index.tsx`: daftar racikan, pencarian real-time, filter kategori, dan empty state.
- [x] Buat `src/app/(tabs)/glossary.tsx`: daftar istilah, pencarian real-time, filter kategori, dan empty state.
- [x] Buat `src/app/recipe/[id].tsx`: hero image, badge kategori, quick spec bar, daftar bahan, dan langkah seduh.
- [x] Pastikan tombol back dari detail kembali ke daftar tanpa menghapus state pencarian.
- [x] Tambahkan fallback `router.replace('/')` untuk deep link dan refresh web yang tidak punya history.
- [x] Tambahkan `generateStaticParams` agar detail racikan ikut ter-render pada web static export.
- [ ] Verifikasi manual seluruh alur di Expo Go perangkat fisik.

### Fase 5: Poles UI/UX & Verifikasi

- [x] Cek responsivitas di berbagai ukuran layar melalui hook `useResponsiveLayout`.
- [x] Cek aksesibilitas: target sentuh minimal 44x44 pt, kontras WCAG AA, dan `accessibilityLabel` untuk tombol ikon.
- [x] Cek keyboard pada input pencarian (`keyboardShouldPersistTaps="handled"`).
- [x] Finalisasi kurasi foto racikan di `assets/images/recipes/`.
- [x] Optimalkan ukuran foto racikan tanpa mengubah konten.
- [x] Jalankan `npx expo lint`, `npx tsc --noEmit`, `npx expo-doctor`, dan `npx expo install --fix`.
- [x] Verifikasi Android export dan web export.
- [ ] Uji manual alur di Expo Go perangkat: Splash, cari/filter, buka detail, kembali, pindah tab, cari istilah, reset, empty state, deep link, dan ID tidak valid.

---

## 3. Urutan Verifikasi Setiap Fase

```bash
npx expo start
npx tsc --noEmit
npx expo lint
npx expo-doctor
npx expo export --platform android
npx expo export --platform web
```

---

## 4. Definition of Done

- [x] Tidak ada layar demo atau data demo yang tersisa.
- [x] Tidak ada URL gambar remote.
- [x] Tidak ada `any` yang tidak terdokumentasi.
- [x] Semua teks resep dan istilah berasal dari `src/data/`.
- [x] Semua warna berasal dari `src/constants/theme.ts`.
- [x] Alur di `docs/user_flow_flowchart_diagram.md` berjalan tanpa dead-end.
- [x] `npx expo lint`, `npx tsc --noEmit`, dan `npx expo-doctor` lolos.
- [x] Android export dan web export lolos.
- [ ] Uji perangkat fisik di Expo Go.
- [ ] Build rilis EAS dan pengujian di perangkat rilis.

---

## 5. Catatan Perbedaan dari Roadmap Lama

- **Tidak ada `create-expo-app`:** proyek sudah memakai Expo SDK 57 dan Expo Router.
- **Tidak ada React Navigation manual:** navigasi memakai file-based routing di `src/app/`.
- **Data dipindahkan ke `src/data/`:** folder `data/` hanya menjadi materi awal untuk agen, lalu dihapus setelah migrasi.
- **Gambar sepenuhnya lokal:** URL Unsplash diganti aset di `assets/images/recipes/` agar klaim 100% offline benar-benar terpenuhi.
- **Web static export:** route dinamis `recipe/[id]` memakai `generateStaticParams` agar halaman detail tersedia saat deploy static.
