# Screen Layouts & Structural Blueprint

Dokumen ini menjadi acuan tata letak, hierarki komponen, dan aturan spacing untuk setiap layar KalaSeduh.

## 1. Aturan Global Layout & Spacing

- **Safe Area:** Seluruh layar dibungkus `SafeAreaView` dari `react-native-safe-area-context`.
- **Screen Padding Horizontal:** `20px` di ponsel, `16px` di ponsel sangat kecil, dan `32px` di desktop.
- **Section Gap:** `20px` secara vertikal.
- **Card Gap:** `12px` secara vertikal dan antar kolom.
- **Border Radius:**
  - Kartu besar / hero: `16px` sampai `24px`
  - Search bar dan kartu list: `12px`
  - Pill / chip kategori: `999px`

## 2. Splash Screen

- **Konfigurasi:** `expo-splash-screen` native dengan background `#FAF7F2`.
- **Aset:** mark KalaSeduh, wordmark Lora Bold, dan tagline "Panduan Racikan & Kamus Kopi".
- **Durasi:** splash native tampil sampai font selesai dimuat. Tidak ada delay buatan.
- **Layout:** gambar splash berada di tengah layar dengan lebar `220px`.

## 3. Layar 1: Halaman Utama - Daftar Racikan (Tab 1)

```text
+------------------------------------------+
| [SafeArea Top]                           |
| Mau meracik apa hari ini? (13px)         |
| KalaSeduh              (26px, Lora Bold) |
|                                          |
| +--------------------------------------+ |
| | 🔍 Cari nama racikan...          [X] | |  <- SearchInput (Height: 48px)
| +--------------------------------------+ |
|                                          |
| [Semua] [Espresso Based] [Manual Brew]   |  <- Horizontal ScrollView
| [Kopi Susu] [Signature]                  |
|                                          |
| +--------------------------------------+ |
| | +--------+  Kopi Susu Gula Aren      | |
| | |        |  Creamy, manis aren       | |  <- RecipeCard
| | |  Foto  |  [18 gr]  [250 ml]        | |
| | +--------+                           | |
| +--------------------------------------+ |
| +--------------------------------------+ |
| | +--------+  V60 Japanese Iced        | |
| | |        |  Segar, fruity, floral    | |
| | |  Foto  |  [15 gr]  [225 ml]        | |
| | +--------+                           | |
| +--------------------------------------+ |
|                                          |
+------------------------------------------+
|   [ ☕ Racikan ]    |   [ 📖 Kamus ]     |  <- Bottom Tab Bar (64px + safe area)
+------------------------------------------+
```

### Detail Perilaku & Edge Cases

- **Scrolling:** Gunakan `FlatList` untuk daftar resep. Header, search bar, dan filter berada di atas `FlatList`.
- **Grid:** 1 kolom di ponsel, 2 kolom di tablet, 3 kolom di desktop lebar.
- **Empty State (pencarian tidak ditemukan):**
  - Ikon cangkir kosong di tengah layar.
  - Teks utama: "Racikan tidak ditemukan" (`16px`, SemiBold).
  - Subteks: "Coba kata kunci lain atau ubah filter kategori."
  - Tombol sekunder: "Reset Pencarian".
- **Empty State (belum ada data):** "Belum ada racikan" dengan tombol "Tambah Racikan".
- **FAB:** tombol tambah `56x56px` di kanan bawah, label "Tambah racikan".

## 4. Layar 2: Halaman Detail Racikan (Stack Screen)

```text
+------------------------------------------+
| [←] (Tombol Back Floating, 44x44)        |
|                                          |
|          HERO IMAGE MINUMAN              |  <- Height: 260px, Rounded Bottom: 24px
|                                          |
+------------------------------------------+
| [Kopi Susu] (Category Badge)             |
| Kopi Susu Gula Aren Klasik (24px, Lora)  |
| "Perpaduan espresso bold dengan susu..." |
|                                          |
| +----------+  +----------+  +----------+ |
| |  18 gr   |  |  Dingin  |  |   Fine   | |  <- Quick Spec Bar
| |   Kopi   |  |   Suhu   |  | Gilingan | |
| +----------+  +----------+  +----------+ |
|                                          |
| Takaran & Bahan (16px, Bold)             |
| +--------------------------------------+ |
| | Espresso 70% Arabica, 30% Robusta  36 ml | |
| | Susu UHT Full Cream               120 ml | |
| | Sirup Gula Aren Cair               22 ml | |
| | Es Batu Kristal                    90 gr | |
| +--------------------------------------+ |
|                                          |
| Cara Meracik (16px, Bold)                |
| (1) Tuang sirup gula aren ke dasar gelas |  <- StepItem
| (2) Masukkan es batu hingga 3/4 gelas    |
| (3) Tuang susu perlahan, lalu espresso   |
|                                          |
| [Padding Bottom: 40px]                   |
+------------------------------------------+
```

### Detail Perilaku

- **Container:** `ScrollView` dengan `showsVerticalScrollIndicator={false}`.
- **Tombol Back:** posisi absolute di pojok kiri atas, ukuran `44x44px`, latar `rgba(255, 255, 255, 0.88)`, border `1px #E4DDD3`. Jika tidak ada history, kembali ke daftar.
- **Hero:** full-bleed di ponsel, sudut bawah membulat `24px`. Di layar lebar, hero dan ringkasan berada di kolom kiri, bahan dan langkah di kolom kanan.
- **ID tidak valid:** tampilkan empty state "Racikan tidak ditemukan" dengan tombol "Kembali ke Daftar".

## 5. Layar 3: Halaman Kamus Kopi (Tab 2)

```text
+------------------------------------------+
| [SafeArea Top]                           |
| Kamus & Panduan  (26px, Lora Bold)       |
| Referensi istilah seduh & takaran dasar  |
|                                          |
| +--------------------------------------+ |
| | 🔍 Cari istilah (cth: Ristretto)...  | |  <- SearchInput
| +--------------------------------------+ |
|                                          |
| [Semua] [Istilah Seduh] [Gilingan] [Takaran]
|                                          |
| +--------------------------------------+ |
| | Ristretto             [Istilah Seduh]| |  <- GlossaryCard
| | Ekstraksi espresso singkat dengan    | |
| | volume air lebih sedikit sehingga    | |
| | rasa kopi terasa lebih pekat & manis.| |
| +--------------------------------------+ |
| +--------------------------------------+ |
| | Fine (Gilingan Halus)  [Ukuran Gilingan] | |
| | Tekstur bubuk kopi sehalus garam     | |
| | dapur, umum untuk mesin espresso.    | |
| +--------------------------------------+ |
|                                          |
+------------------------------------------+
|   [ ☕ Racikan ]    |   [ 📖 Kamus ]     |  <- Bottom Tab Bar
+------------------------------------------+
```

### Detail Perilaku & Edge Cases

- **Pencarian:** mencocokkan term dan definition secara real-time.
- **Filter:** Semua, Istilah Seduh, Ukuran Gilingan, Konversi Takaran.
- **Empty State (pencarian):** "Istilah tidak ditemukan" dengan tombol "Reset Pencarian".
- **Empty State (belum ada data):** "Belum ada istilah" dengan tombol "Tambah Istilah".
- **Kartu:** dapat ditekan untuk membuka detail istilah.
- **FAB:** tombol tambah `56x56px` di kanan bawah, label "Tambah istilah".
- **State pencarian:** tetap tersimpan saat pengguna pindah tab atau kembali dari detail.

## 6. Form Racikan (Modal)

```text
+------------------------------------------+
| Batal        Tambah Racikan       Simpan |
+------------------------------------------+
| [ Preview Foto 4:3 ]                     |
| [ Pilih Foto ]  [ Hapus Foto ]           |
|                                          |
| Judul                                    |
| Ringkasan                                |
| Kategori: [Espresso] [Manual] [Susu] ... |
|                                          |
| Kopi (gr)        Suhu                    |
| Gilingan         Takaran (ml)            |
|                                          |
| Profil Rasa (opsional)                   |
| Bahan (opsional)  [+ Tambah Bahan]       |
| [ Nama bahan ] [ Takaran ] [x]           |
|                                          |
| Cara Meracik                             |
| [ Satu langkah per baris               ] |
+------------------------------------------+
```

- **Validasi:** judul, ringkasan, kopi, suhu, gilingan, takaran, dan minimal satu langkah wajib. Bahan harus lengkap atau kosong.
- **Foto:** opsional; preview menampilkan foto baru, foto tersimpan, atau placeholder.
- **Batal dengan perubahan:** konfirmasi "Buang perubahan?".

## 7. Detail Kamus (Stack Screen)

```text
+------------------------------------------+
| [←]                          [✎] [🗑]    |
|                                          |
|              [ 📖 ]                      |
|         [Istilah Seduh]                  |
|              Ristretto                   |
| Ekstraksi espresso yang dihentikan ...   |
+------------------------------------------+
```

- **Top bar:** back, edit, dan hapus `44x44px`.
- **Hapus:** konfirmasi native, lalu kembali ke kamus.
- **ID tidak valid:** "Istilah tidak ditemukan" dengan tombol "Kembali ke Kamus".

## 8. Form Kamus (Modal)

```text
+------------------------------------------+
| Batal           Tambah Istilah    Simpan |
+------------------------------------------+
| Istilah                                  |
| Definisi                                 |
| Kategori: [Istilah] [Gilingan] [Takaran] |
+------------------------------------------+
```

- **Validasi:** istilah dan definisi wajib.
- **Batal dengan perubahan:** konfirmasi "Buang perubahan?".

## 9. Motion

- Item list masuk dengan fade/slide `220ms`, keluar `160ms`, dan layout transition `220ms`.
- Kartu dan FAB mengecil sedikit saat ditekan.
- `useReducedMotion` mematikan animasi list dan FAB.
- Form memakai modal presentation dengan transisi native.
