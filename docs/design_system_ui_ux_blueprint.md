# Design System & UI/UX Blueprint: Aplikasi Panduan Racikan Kopi

Dokumen ini menjadi acuan visual, arsitektur tampilan, dan referensi komponen untuk aplikasi mobile statis **KalaSeduh**.

## 1. Konsep & Vibe Visual: "Warm Minimalist Coffee Journal"

- **Karakter utama:** Hangat, bersih, organik, dan mudah dibaca saat berada di meja bar atau dapur.
- **Referensi gaya:** Buku menu specialty coffee modern, majalah kinfolk, dan aplikasi resep minimalis seperti Mela atau Filtru.
- **Prinsip UX:** Minim distraksi, kontras tinggi antara teks dan latar, serta hierarki informasi takaran (gram/ml) yang langsung terbaca.

## 2. Palet Warna

| Peran | Token | Hex | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Background Utama** | `background` | `#FAF7F2` | Latar belakang seluruh layar. |
| **Surface / Card** | `surface` | `#FFFFFF` | Kartu racikan, search bar, dan kartu bahan. |
| **Surface Sekunder** | `surfaceSecondary` | `#EFECE6` | Chip tidak aktif, badge, dan kotak spesifikasi. |
| **Primary / Brand** | `primary` | `#2C1E16` | Judul, ikon, dan elemen penekanan kuat. |
| **Secondary Text** | `secondaryText` | `#6E5D52` | Deskripsi, subjudul, dan label. |
| **Accent** | `accent` | `#C86D3B` | Border fokus dan aksen non-teks. Rasio 3.68:1 di atas putih, lolos batas 3:1 untuk boundary UI. |
| **Accent Strong** | `accentStrong` | `#A34F25` | Chip aktif, label tab aktif, dan teks takaran. Rasio 5.67:1 di atas putih dan 4.81:1 di atas `surfaceSecondary`. |
| **Border / Divider** | `border` | `#E4DDD3` | Garis tepi kartu dan divider. |
| **Input Border** | `inputBorder` | `#8A786C` | Garis tepi search input. Rasio 4.21:1 di atas putih agar boundary kontrol tetap terlihat. |
| **Tab Inactive** | `tabInactive` | `#7A6A5E` | Label dan ikon tab tidak aktif. Rasio 5.18:1 di atas putih dan 4.85:1 di atas cream. |
| **On Accent** | `onAccent` | `#FFFFFF` | Teks di atas `accentStrong`. |

**Aturan kontras:** teks normal minimal 4.5:1, teks besar minimal 3:1, dan boundary kontrol minimal 3:1.

## 3. Tipografi

Gunakan font dari paket `@expo-google-fonts` dan muat hanya weight yang dipakai.

- **Font judul:** **Lora** (SemiBold / Bold). Memberi kesan editorial dan personal seperti buku catatan resep.
- **Font teks dan UI:** **Plus Jakarta Sans** (Regular, Medium, SemiBold, Bold). Tajam untuk membaca angka takaran seperti `18 gr`, `250 ml`, atau `92°C`.

### Skala Ukuran Teks

- **Page Title:** `26px` / `34px`, Lora Bold (`#2C1E16`). Turun ke `24px` / `30px` di layar sangat kecil.
- **Detail Title:** `24px` / `32px`, Lora Bold (`#2C1E16`).
- **Recipe Card Title:** `18px` / `24px`, Lora SemiBold (`#2C1E16`).
- **Section Header:** `16px` / `22px`, Plus Jakarta Sans Bold (`#2C1E16`).
- **Body:** `14px` / `22px`, Plus Jakarta Sans Regular (`#4A3B32`).
- **Caption / Badge:** `12px` / `16px`, Plus Jakarta Sans Medium (`#6E5D52` atau `#A34F25`).
- **Subtitle / Greeting:** `13px` / `18px`, Plus Jakarta Sans Medium (`#6E5D52`).
- **Spec Value:** `15px` / `20px`, Plus Jakarta Sans Bold (`#2C1E16`).

## 4. Navigasi dan Layout Layar

### A. Bottom Tab Bar

- **Tinggi konten:** `64px` ditambah safe area bawah.
- **Latar:** `#FFFFFF`, garis atas `1px` `#E4DDD3`.
- **Dua tab:** **Racikan** (ikon `Coffee`) dan **Kamus** (ikon `BookOpen`).
- **State aktif:** ikon dan label `#A34F25`. Tidak ada garis indikator terpisah; perubahan warna menandai tab aktif dan state selected tetap diekspos ke accessibility.
- **State non-aktif:** ikon dan label `#7A6A5E`.
- **Touch target:** seluruh item tab, minimal `44x44 pt`.

### B. Layar 1: Halaman Utama (Tab Racikan)

- **Header:** sapaan "Mau meracik apa hari ini?" dan judul aplikasi "KalaSeduh".
- **Search Bar:** rounded rectangle `12px`, latar `#FFFFFF`, border `#8A786C`, border fokus `#C86D3B`, ikon kaca pembesar di kiri, tombol `X` di kanan saat ada teks.
- **Category Filter:** *Semua*, *Espresso Based*, *Manual Brew*, *Kopi Susu*, *Signature*.
  - Aktif: latar `#A34F25`, teks `#FFFFFF`.
  - Tidak aktif: latar `#EFECE6`, teks `#6E5D52`.
  - Horizontal scroll di ponsel, wrap di tablet dan desktop.
- **Daftar Kartu Racikan:** list horizontal, gambar persegi `84x84px` (`72x72px` di ponsel compact) di kiri, judul, profil rasa, dan badge takaran di kanan. Kartu putih, border `1px #E4DDD3`, radius `12px`. Grid 1, 2, atau 3 kolom mengikuti lebar layar.
- **Empty State:** ikon, judul `16px` SemiBold, deskripsi, dan tombol reset.

### C. Layar 2: Halaman Detail Racikan (Stack Screen)

- **Top Bar:** tombol back melingkar `44x44px`, latar `rgba(255, 255, 255, 0.88)`, border `#E4DDD3`, ikon panah `#2C1E16`. Jika tidak ada history (deep link atau refresh web), tombol kembali ke daftar.
- **Hero Image:** tinggi `260px` di ponsel, `300px` di tablet, `320px` di desktop; sudut bawah membulat `24px`; full-bleed di ponsel.
- **Header Info:** badge kategori, nama racikan `24px` Lora Bold, dan deskripsi `14px` / `22px`.
- **Quick Spec Bar:** tiga kotak `#EFECE6` berisi **Kopi**, **Suhu**, dan **Gilingan**. Di ponsel compact, kotak wrap menjadi 2+1.
- **Takaran & Bahan:** kartu putih, border `1px #E4DDD3`, radius `16px`. Nama bahan rata kiri, takaran rata kanan dengan teks `#A34F25`.
- **Langkah Meracik:** daftar bernomor dengan lingkaran `28x28px` `#2C1E16` dan teks instruksi `14px` / `22px`.
- **ID tidak valid:** tampilkan empty state dengan tombol "Kembali ke Daftar".

### D. Layar 3: Halaman Kamus Kopi (Tab Kamus)

- **Header:** judul "Kamus & Panduan" dan subjudul "Referensi istilah seduh & takaran dasar".
- **Search Bar:** sama dengan halaman Racikan.
- **Filter:** *Semua*, *Istilah Seduh*, *Ukuran Gilingan*, *Konversi Takaran*.
- **Kartu Istilah:** term `16px` Bold, badge kategori `12px`, dan definisi `14px` / `22px`. Kartu putih, border `1px #E4DDD3`, radius `12px`.

## 5. Komponen UI Utama

1. `RecipeCard.tsx`: kartu racikan di halaman utama.
2. `CategoryPill.tsx`: chip filter kategori.
3. `SearchInput.tsx`: input pencarian dengan ikon dan tombol clear.
4. `IngredientRow.tsx`: baris nama bahan dan takaran.
5. `StepItem.tsx`: langkah pembuatan dengan nomor urut.
6. `GlossaryCard.tsx`: kartu istilah kamus.
7. `EmptyState.tsx`: tampilan kosong dengan ikon, pesan, dan tombol reset.

## 6. Data Statis

Skema tipe berada di `src/types/index.ts`. Data berada di `src/data/recipes.ts` dan `src/data/glossary.ts`. Semua gambar racikan berada di `assets/images/recipes/` dan diimpor dengan `require()`.

Field `temperature` dapat berisi suhu air seduh (contoh `92°C`) atau suhu sajian (contoh `Dingin`). Label UI memakai "Suhu" untuk kedua kasus.

## 7. Aksesibilitas dan Perilaku

- Semua layar memakai `SafeAreaView` dari `react-native-safe-area-context`.
- Target sentuh minimal `44x44 pt`.
- Teks memenuhi WCAG AA: 4.5:1 untuk teks normal dan 3:1 untuk teks besar.
- Tombol ikon memiliki `accessibilityLabel`.
- Setiap layar data memiliki empty state.
- Deep link ke detail tidak boleh berakhir di jalan buntu.
- Tidak ada animasi dekoratif; interaksi memakai feedback pressed dan perubahan warna.
