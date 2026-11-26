# KalaSeduh

Aplikasi mobile **100% statis dan offline** sebagai panduan racikan kopi dan kamus istilah kopi. Dibangun dengan **React Native**, **Expo SDK 57**, **Expo Router**, dan **TypeScript**.

## Status

Fase 1 sampai Fase 4 selesai. Fase 5 sudah diimplementasikan, tetapi uji perangkat fisik dan build rilis belum dilakukan.

Aplikasi ini bersifat read-only. Tidak ada fitur tambah, edit, atau hapus racikan.

## Fitur

- Daftar racikan kopi dengan pencarian real-time (nama, profil rasa, bahan) dan filter kategori.
- Halaman detail berisi foto lokal, takaran, suhu, gilingan, bahan, dan langkah seduh.
- Kamus kopi dengan pencarian real-time dan filter kategori istilah.
- Empty state dengan tombol reset pada Racikan dan Kamus.
- Deep link ke detail racikan dengan fallback kembali ke daftar.

## Tech Stack

- **Framework:** Expo SDK 57 dan React Native 0.86
- **Routing:** Expo Router (file-based routing)
- **Language:** TypeScript strict
- **Icons:** lucide-react-native
- **Typography:** Lora dan Plus Jakarta Sans
- **Data:** Data statis lokal di `src/data/`

## Menjalankan Aplikasi

```bash
npm install
npx expo start
```

Buka aplikasi dengan **Expo Go** di perangkat fisik, atau tekan `a` / `w` untuk emulator Android / browser.

## Pengecekan

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
npx expo export --platform android
npx expo export --platform web
```

## Struktur Proyek

```text
src/
  app/            Rute dan layout Expo Router
  components/     Komponen presentasional reusable
  constants/      Token tema
  data/           Data statis racikan dan kamus
  hooks/          Hook layout responsif
  types/          Tipe TypeScript bersama
assets/
  brand/          Sumber mark KalaSeduh
  images/         Ikon, splash, favicon, dan foto racikan
docs/             Dokumen produk, desain, arsitektur, dan roadmap
```

## Dokumentasi

- `docs/ai_agent_rules_system_prompt.md`
- `docs/project_architecture_data_schema.md`
- `docs/design_system_ui_ux_blueprint.md`
- `docs/screen_layouts_wireframe_blueprint.md`
- `docs/development_roadmap_ai_instructions.md`
- `docs/user_flow_flowchart_diagram.md`

## Aset dan Lisensi

Ikon, splash, dan favicon KalaSeduh dibuat khusus untuk proyek ini. Lima foto racikan dilisensikan untuk proyek ini dan tidak tercakup lisensi MIT. Lihat `ASSETS.md`.

Kode proyek memakai lisensi MIT. Lihat `LICENSE` dan `NOTICE` untuk atribusi template Expo.

## Keamanan

Aplikasi ini tidak memiliki backend, autentikasi, atau data pengguna. Temuan audit upstream yang masih terbuka didokumentasikan di `SECURITY.md`.
