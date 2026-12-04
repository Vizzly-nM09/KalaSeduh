# Project Architecture & Static Data Schema

Dokumen ini mengatur struktur direktori, penyimpanan lokal, pola state, dan struktur data untuk aplikasi **KalaSeduh**.

## 1. Tech Stack & Library Utama

- **Framework:** React Native (Expo SDK 57, TypeScript strict)
- **Navigasi:** Expo Router (file-based routing, bottom tab + native stack)
- **Ikon:** `lucide-react-native` dengan `react-native-svg`
- **Tipografi:** `expo-font` dengan `@expo-google-fonts/lora` dan `@expo-google-fonts/plus-jakarta-sans`
- **Data lokal:** `@react-native-async-storage/async-storage`
- **Foto:** `expo-image-picker` dan `expo-file-system`
- **Motion:** `react-native-reanimated`
- **State:** React Context di `src/providers/AppDataProvider.tsx`, tanpa backend

## 2. Struktur Folder Proyek

```text
KalaSeduh/
├── assets/
│   ├── brand/                 # Sumber mark SVG
│   └── images/
│       ├── recipes/           # Foto seed dan placeholder
│       ├── icon.png
│       ├── android-icon-*.png
│       ├── splash-icon.png
│       └── favicon.png
├── src/
│   ├── app/
│   │   ├── _layout.tsx        # Root stack, provider, splash, status bar
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx    # Bottom tab: Racikan & Kamus
│   │   │   ├── index.tsx      # Daftar racikan
│   │   │   └── glossary.tsx   # Daftar kamus
│   │   ├── recipe/
│   │   │   ├── [id].tsx       # Detail racikan
│   │   │   └── form.tsx       # Tambah/edit racikan (modal)
│   │   └── glossary/
│   │       ├── [id].tsx       # Detail istilah
│   │       └── form.tsx       # Tambah/edit istilah (modal)
│   ├── components/            # Komponen presentasional reusable
│   ├── constants/
│   │   └── theme.ts
│   ├── data/
│   │   ├── recipes.ts         # Seed racikan
│   │   ├── recipeImages.ts    # Peta imageKey dan placeholder
│   │   └── glossary.ts        # Seed istilah
│   ├── hooks/
│   │   └── useResponsiveLayout.ts
│   ├── lib/
│   │   ├── createId.ts
│   │   ├── recipeForm.ts
│   │   └── glossaryForm.ts
│   ├── providers/
│   │   └── AppDataProvider.tsx
│   ├── storage/
│   │   ├── keys.ts
│   │   ├── localStore.ts
│   │   └── imageStorage.ts
│   └── types/
│       └── index.ts
├── docs/
├── AGENTS.md
├── ASSETS.md
├── LICENSE
├── NOTICE
├── SECURITY.md
├── app.json
└── package.json
```

## 3. Skema Data (`src/types/index.ts`)

### A. Racikan Kopi

```typescript
export type RecipeCategory =
  | 'Semua'
  | 'Espresso Based'
  | 'Manual Brew'
  | 'Kopi Susu'
  | 'Signature';

export type RecipeCategoryValue = Exclude<RecipeCategory, 'Semua'>;

export type RecipeImageKey =
  | 'kopi-susu-gula-aren'
  | 'v60-japanese-iced'
  | 'iced-americano-long-black'
  | 'spanish-iced-latte'
  | 'orange-espresso-tonic';

export interface Ingredient {
  name: string;
  amount: string;
}

export interface RecipeSpecs {
  coffeeWeight: string;
  temperature: string;
  grindSize: string;
  totalVolume: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: RecipeCategoryValue;
  flavorNotes: string;
  description: string;
  specs: RecipeSpecs;
  ingredients: Ingredient[];
  steps: string[];
  imageKey?: RecipeImageKey;
  imageUri?: string;
}

export type RecipeInput = Omit<Recipe, 'id'>;
```

`imageKey` menunjuk foto seed. `imageUri` menunjuk foto pengguna di document directory. `getRecipeImage(recipe)` memilih `imageUri`, lalu `imageKey`, lalu placeholder.

### B. Kamus Kopi

```typescript
export type GlossaryCategory =
  | 'Semua'
  | 'Istilah Seduh'
  | 'Ukuran Gilingan'
  | 'Konversi Takaran';

export type GlossaryCategoryValue = Exclude<GlossaryCategory, 'Semua'>;

export interface GlossaryItem {
  id: string;
  term: string;
  category: GlossaryCategoryValue;
  definition: string;
}

export type GlossaryInput = Omit<GlossaryItem, 'id'>;
```

## 4. Penyimpanan Lokal & CRUD

- Key AsyncStorage: `@kalaseduh/recipes/v1`, `@kalaseduh/glossary/v1`, dan `@kalaseduh/seed-version`.
- Saat pertama dibuka, data seed ditulis ke AsyncStorage. Setelah itu semua item dapat diedit dan dihapus.
- Menghapus semua item tidak memicu seed ulang karena key sudah berisi array kosong.
- `AppDataProvider` menyediakan `recipes`, `glossary`, `isLoading`, `loadError`, `saveRecipe`, `deleteRecipe`, `saveGlossaryItem`, dan `deleteGlossaryItem`.
- Mutasi menulis ke AsyncStorage terlebih dahulu, lalu memperbarui state React.
- Foto pengguna disalin ke folder `recipe-images` di document directory. URI disimpan di JSON.
- Menghapus atau mengganti foto lama dilakukan best-effort setelah penyimpanan berhasil.
- Upload foto hanya tersedia di mobile. Di web, field foto disembunyikan dan teks tetap dapat dikelola.

## 5. Logika Filtering & Pencarian

- Gunakan `useState` untuk `searchQuery` dan `selectedCategory`.
- Gunakan `useMemo` untuk menyaring data dari provider.
- Cocokkan kategori, lalu `title`, `flavorNotes`, `description`, dan nama bahan pada Racikan.
- Cocokkan `term` dan `definition` pada Kamus.
- Tampilkan `EmptyState` dengan tombol reset jika hasil kosong.
- Bedakan empty state "belum ada data" dari "tidak ditemukan".

## 6. Layout Responsif

`src/hooks/useResponsiveLayout.ts` menghitung kolom, padding, lebar konten, lebar kartu, tinggi hero, dan ukuran judul berdasarkan `useWindowDimensions`.

## 7. Web Static Export

`app.json` memakai `web.output: "static"`. `src/app/recipe/[id].tsx` dan `src/app/glossary/[id].tsx` mengekspor `generateStaticParams` agar data seed memiliki halaman statis. Item yang dibuat saat runtime hanya ada di client; direct link ke item tersebut memerlukan SPA fallback di host.

## 8. Batasan Arsitektur

- Tidak ada backend, database server, REST API, autentikasi, atau sinkronisasi.
- Tidak ada gambar remote.
- Data pengguna hanya berada di perangkat.
- Semua warna dan ukuran visual berasal dari `src/constants/theme.ts`.
- Lisensi aset dan atribusi berada di `ASSETS.md`, `LICENSE`, dan `NOTICE`.
