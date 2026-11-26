# Project Architecture & Static Data Schema

Dokumen ini mengatur struktur direktori, pola state lokal, dan struktur data statis untuk aplikasi **KalaSeduh**.

## 1. Tech Stack & Library Utama

- **Framework:** React Native (Expo SDK 57, TypeScript strict)
- **Navigasi:** Expo Router (file-based routing, bottom tab + native stack)
- **Ikon:** `lucide-react-native` dengan `react-native-svg`
- **Tipografi:** `expo-font` dengan `@expo-google-fonts/lora` dan `@expo-google-fonts/plus-jakarta-sans`
- **Gambar:** Aset lokal di `assets/images/recipes/` dengan `require()`
- **State:** `useState` dan `useMemo` lokal, tanpa backend

## 2. Struktur Folder Proyek

```text
KalaSeduh/
├── assets/
│   ├── brand/                 # Sumber mark SVG
│   └── images/
│       ├── recipes/           # Foto lokal minuman kopi
│       ├── icon.png           # Ikon aplikasi
│       ├── android-icon-*.png # Ikon adaptive Android
│       ├── splash-icon.png    # Splash native
│       └── favicon.png        # Favicon web
├── src/
│   ├── app/
│   │   ├── _layout.tsx        # Root stack, font, splash, status bar
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx    # Bottom tab: Racikan & Kamus
│   │   │   ├── index.tsx      # Halaman Racikan
│   │   │   └── glossary.tsx   # Halaman Kamus
│   │   └── recipe/
│   │       └── [id].tsx       # Detail racikan
│   ├── components/
│   │   ├── index.ts           # Barrel export
│   │   ├── SearchInput.tsx
│   │   ├── CategoryPill.tsx
│   │   ├── RecipeCard.tsx
│   │   ├── IngredientRow.tsx
│   │   ├── StepItem.tsx
│   │   ├── GlossaryCard.tsx
│   │   └── EmptyState.tsx
│   ├── constants/
│   │   └── theme.ts           # Token warna, tipografi, spacing, radius
│   ├── data/
│   │   ├── recipes.ts         # Data statis racikan
│   │   └── glossary.ts        # Data statis istilah dan takaran
│   ├── hooks/
│   │   └── useResponsiveLayout.ts
│   └── types/
│       └── index.ts           # Tipe Recipe, Ingredient, GlossaryItem
├── docs/
│   ├── ai_agent_rules_system_prompt.md
│   ├── project_architecture_data_schema.md
│   ├── design_system_ui_ux_blueprint.md
│   ├── screen_layouts_wireframe_blueprint.md
│   ├── development_roadmap_ai_instructions.md
│   └── user_flow_flowchart_diagram.md
├── AGENTS.md
├── ASSETS.md
├── LICENSE
├── NOTICE
├── SECURITY.md
├── app.json
└── package.json
```

## 3. Skema Data Statis (`src/types/index.ts`)

### A. Skema Racikan Kopi

```typescript
import type { ImageSourcePropType } from 'react-native';

export type RecipeCategory =
  | 'Semua'
  | 'Espresso Based'
  | 'Manual Brew'
  | 'Kopi Susu'
  | 'Signature';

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
  category: Exclude<RecipeCategory, 'Semua'>;
  flavorNotes: string;
  description: string;
  image: ImageSourcePropType;
  specs: RecipeSpecs;
  ingredients: Ingredient[];
  steps: string[];
}
```

Field `temperature` dapat berisi suhu air seduh (contoh `92°C`) atau suhu sajian (contoh `Dingin`). Label UI memakai "Suhu" untuk kedua kasus.

### B. Skema Kamus Kopi

```typescript
export type GlossaryCategory =
  | 'Semua'
  | 'Istilah Seduh'
  | 'Ukuran Gilingan'
  | 'Konversi Takaran';

export interface GlossaryItem {
  id: string;
  term: string;
  category: Exclude<GlossaryCategory, 'Semua'>;
  definition: string;
}
```

## 4. Logika Filtering & Pencarian

Karena data bersifat statis dan berada di memori lokal:

- Gunakan `useState` untuk `searchQuery` dan `selectedCategory`.
- Gunakan `useMemo` untuk menyaring array data secara instan tanpa tombol submit.
- Cocokkan `selectedCategory === 'Semua'` atau `item.category === selectedCategory`.
- Pada Racikan, cocokkan `title`, `flavorNotes`, dan nama bahan.
- Pada Kamus, cocokkan `term` dan `definition`.
- Tampilkan `EmptyState` dengan tombol reset jika hasil kosong.

## 5. Layout Responsif

`src/hooks/useResponsiveLayout.ts` menghitung:

- `columns` 1, 2, atau 3 berdasarkan lebar layar.
- `horizontalPadding`, `maxContentWidth`, dan `cardWidth`.
- `isCompactPhone`, `isTabletOrMedium`, `isDesktop`, dan `isLandscapePhone`.
- `heroHeight`, `pageTitleSize`, dan `pageTitleLineHeight`.

Gunakan `useWindowDimensions` agar layout mengikuti rotasi dan split-screen.

## 6. Web Static Export

`app.json` memakai `web.output: "static"`. Route dinamis `src/app/recipe/[id].tsx` mengekspor `generateStaticParams` agar setiap racikan menghasilkan halaman statis sendiri saat `npx expo export --platform web`.

## 7. Batasan Arsitektur

- Tidak ada backend, database, REST API, autentikasi, atau penyimpanan pengguna.
- Tidak ada gambar remote.
- Tidak ada state global; state pencarian dan filter cukup berada di masing-masing layar tab.
- Semua warna dan ukuran visual berasal dari `src/constants/theme.ts`.
- Lisensi aset dan atribusi berada di `ASSETS.md`, `LICENSE`, dan `NOTICE`.
