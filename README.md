# KalaSeduh

Aplikasi mobile **100% offline** sebagai panduan racikan kopi dan kamus istilah kopi. Data racikan dan istilah disimpan secara lokal di perangkat. Tidak ada backend, akun, atau sinkronisasi.

## Status

Fase 1 sampai Fase 6 selesai. CRUD lokal, halaman detail kamus, dan foto racikan sudah diimplementasikan. Uji perangkat fisik dan build rilis belum dilakukan.

## Fitur

- Daftar racikan kopi dengan pencarian real-time dan filter kategori.
- Tambah, edit, dan hapus racikan dengan judul, ringkasan, kategori, kopi, suhu, gilingan, takaran, profil rasa, bahan, langkah seduh, dan foto opsional.
- Halaman detail racikan dengan aksi edit dan hapus.
- Kamus kopi dengan pencarian real-time dan filter kategori.
- Tambah, edit, dan hapus istilah, plus halaman detail istilah.
- Foto racikan opsional dengan placeholder lokal.
- Data lokal persisten dan tetap tersedia setelah aplikasi ditutup.
- Empty state, loading state, dan penanganan data lokal yang gagal dimuat.

## Screenshot

| Racikan | Detail Racikan | Kamus | Form Tambah Racikan |
| --- | --- | --- | --- |
| ![Racikan](screenshots/racikan.jpg) | ![Detail Racikan](screenshots/detail-racikan.jpg) | ![Kamus](screenshots/kamus.jpg) | ![Form Tambah Racikan](screenshots/form-racikan.jpg) |

## Flowchart

Flowchart Mermaid yang dirender langsung oleh GitHub ada di [design/flowchart.md](design/flowchart.md). Halaman ini menjadi acuan publik alur navigasi, CRUD racikan, dan CRUD istilah.

## Tech Stack

- **Framework:** Expo SDK 58 dan React Native 0.88
- **Routing:** Expo Router (file-based routing)
- **Language:** TypeScript strict
- **Icons:** lucide-react-native
- **Typography:** Lora dan Plus Jakarta Sans
- **Local data:** AsyncStorage
- **Photos:** expo-image-picker dan expo-file-system
- **Motion:** react-native-reanimated

## Menjalankan Aplikasi

```bash
npm install
npx expo start
```

Buka aplikasi dengan **Expo Go** di perangkat fisik, atau tekan `a` / `w` untuk emulator Android / browser.

Upload foto hanya tersedia di aplikasi mobile. Di web, field foto disembunyikan.

## Pengecekan

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
npx expo export --platform android
npx expo export --platform web
```

## Build dengan EAS

```bash
npx eas-cli login
npx eas-cli init
npx eas-cli build --platform android --profile preview
```

Profil build ada di `eas.json`. Profil `preview` menghasilkan APK internal. Profil `production` menghasilkan AAB untuk Play Store dan menaikkan version code secara remote. Untuk iOS, siapkan akun Apple Developer dan daftarkan perangkat lewat `npx eas-cli device:create` sebelum build internal.

## Struktur Proyek

```text
src/
  app/            Rute dan layout Expo Router
  components/     Komponen presentasional reusable
  constants/      Token tema
  data/           Data seed racikan dan kamus
  hooks/          Hook layout responsif
  lib/            Helper form, validasi, dan ID
  providers/      Provider data lokal
  storage/        AsyncStorage dan penyimpanan foto
  types/          Tipe TypeScript bersama
assets/
  brand/          Sumber mark KalaSeduh
  images/         Ikon, splash, favicon, dan foto racikan
design/           Flowchart Mermaid yang dirender GitHub
docs/             Dokumen produk, desain, arsitektur, dan roadmap
screenshots/      Tangkapan layar aplikasi untuk README
```

## Dokumentasi

- [design/flowchart.md](design/flowchart.md)
- `docs/ai_agent_rules_system_prompt.md`
- `docs/project_architecture_data_schema.md`
- `docs/design_system_ui_ux_blueprint.md`
- `docs/screen_layouts_wireframe_blueprint.md`
- `docs/development_roadmap_ai_instructions.md`
- `docs/user_flow_flowchart_diagram.md`

## Aset dan Lisensi

Ikon, splash, favicon, dan placeholder KalaSeduh dibuat khusus untuk proyek ini. Lima foto racikan dilisensikan untuk proyek ini dan tidak tercakup lisensi MIT. Lihat `ASSETS.md`.

Kode proyek memakai lisensi MIT. Lihat `LICENSE` dan `NOTICE` untuk atribusi template Expo.

## Keamanan

Aplikasi tidak memiliki backend, autentikasi, atau transmisi data pengguna. Data racikan dan istilah disimpan lokal di perangkat, dan akses galeri hanya diminta saat pengguna memilih foto. Temuan audit upstream yang masih terbuka didokumentasikan di `SECURITY.md`.
