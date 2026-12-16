# KalaSeduh Agent Guide

KalaSeduh is a 100% offline coffee recipe and glossary app. Users can add, edit,
and delete recipes and glossary terms locally. There are no accounts, backend,
database, REST API, or network dependencies.

## Stack baseline

- Expo SDK 57 (`expo` `~57.0.34`), React Native `0.86.3`, React `19.2.3`
- TypeScript `~6.0.3` with `strict: true`
- Expo Router `~57.0.32` with typed routes and React Compiler
- npm with `package-lock.json`
- Local data: AsyncStorage and image files in the app document directory
- Path aliases: `@/*` maps to `./src/*`, `@/assets/*` maps to `./assets/*`

## Commands

```bash
npm install
npx expo start
npx tsc --noEmit
npx expo lint
npx expo-doctor
npx expo export --platform android
npx expo export --platform web
```

Run `npx tsc --noEmit`, `npx expo lint`, and `npx expo-doctor` before declaring
a task done.

## Project rules

- Keep the app 100% offline. Do not add a backend, auth, database, REST client,
  or cloud sync.
- Use Expo Router only. Routes live in `src/app/`. Do not add React Navigation
  manually or `App.tsx`.
- Seed recipe and glossary content lives in `src/data/recipes.ts` and
  `src/data/glossary.ts`. User content is read through
  `src/providers/AppDataProvider.tsx` and persisted with `src/storage/`.
- Import colors, typography, spacing, and radius from
  `src/constants/theme.ts`. Do not add raw hex values in screens or components.
- Keep types and input contracts in `src/types/index.ts`. Use
  `ImageSourcePropType` for local image sources.
- Recipe images are local files in `assets/images/recipes/`. User photos are
  copied into the app document directory. Do not use remote image URLs.
- Use the reusable components in `src/components/` and the responsive hook in
  `src/hooks/useResponsiveLayout.ts`.
- Wrap screens in `SafeAreaView` from `react-native-safe-area-context`.
- Keep touch targets at least 44x44 pt, preserve WCAG AA contrast, and label
  icon-only controls.
- Handle loading, empty, and error states. A failed local storage read shows a
  banner and keeps seed data usable.
- Avoid em dashes in UI copy and documentation.
- Do not fabricate statistics, testimonials, or claims.

## Folder map

```text
src/
  app/            Expo Router routes and layouts
  components/     Reusable presentation components
  constants/      Theme tokens
  data/           Static seed recipe and glossary data
  hooks/          Responsive layout hook
  lib/            Form validation, IDs, and pure helpers
  providers/      App data provider and CRUD actions
  storage/        AsyncStorage and image file storage
  types/          Shared TypeScript types
assets/
  brand/          Source brand mark
  images/         App icon, splash, favicon, placeholder, and recipe photos
docs/             Product, design, architecture, and roadmap docs
```

## Assets and licenses

See `ASSETS.md` for brand asset and photo licensing. The app icon, splash, and
placeholder are original KalaSeduh assets. The project is MIT licensed; the Expo
template portions are covered by `NOTICE`.

## Before release

- Verify CRUD, photo upload, persistence, and empty states in Expo Go on a
  physical device.
- Check both Android and web exports.
- Confirm the app icon, splash, placeholder, and photos are the final approved
  assets.
- Re-run the checks above.
