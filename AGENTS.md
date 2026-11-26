# KalaSeduh Agent Guide

KalaSeduh is a 100% static and offline coffee recipe and glossary app. It is a
read-only guide: no accounts, backend, database, REST API, or user-generated
content.

## Stack baseline

- Expo SDK 57 (`expo` `~57.0.34`), React Native `0.86.3`, React `19.2.3`
- TypeScript `~6.0.3` with `strict: true`
- Expo Router `~57.0.32` with typed routes and React Compiler
- npm with `package-lock.json`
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

- Keep the app 100% static and offline. Do not add a backend, auth, database,
  REST client, or login screens.
- Use Expo Router only. Routes live in `src/app/`. Do not add React Navigation
  manually or `App.tsx`.
- All recipe and glossary copy lives in `src/data/recipes.ts` and
  `src/data/glossary.ts`. Do not hardcode content in screens.
- Import colors, typography, spacing, and radius from
  `src/constants/theme.ts`. Do not add raw hex values in screens or components.
- Keep types in `src/types/index.ts` and use `ImageSourcePropType` for local
  images.
- Recipe images are local files in `assets/images/recipes/` and are imported
  with `require()`. Do not use remote image URLs.
- Use the reusable components in `src/components/` and the responsive hook in
  `src/hooks/useResponsiveLayout.ts`.
- Wrap screens in `SafeAreaView` from `react-native-safe-area-context`.
- Keep touch targets at least 44x44 pt, preserve WCAG AA contrast, and label
  icon-only controls.
- Handle empty states and invalid recipe IDs. The app is static, so async
  loading and network error states do not apply.
- Avoid em dashes in UI copy and documentation.
- Do not fabricate statistics, testimonials, or claims.

## Folder map

```text
src/
  app/            Expo Router routes and layouts
  components/     Reusable presentation components
  constants/      Theme tokens
  data/           Static recipe and glossary data
  hooks/          Responsive layout hook
  types/          Shared TypeScript types
assets/
  brand/          Source brand mark
  images/         App icon, splash, favicon, and recipe photos
docs/             Product, design, architecture, and roadmap docs
```

## Assets and licenses

See `ASSETS.md` for brand asset and photo licensing. The app icon and splash are
original KalaSeduh assets. The project is MIT licensed; the Expo template
portions are covered by `NOTICE`.

## Before release

- Verify the app in Expo Go on a physical device.
- Check both Android and web exports.
- Confirm the app icon, splash, and photos are the final approved assets.
- Re-run the checks above.
