# Security

KalaSeduh is an offline application. It has no backend, authentication, database
server, or transmission of user data. Recipe and glossary data are stored in
AsyncStorage on the device. User-selected photos are copied into the app
document directory. The app requests photo-library access only when the user
chooses a photo.

## Reporting

If you find a security issue, use GitHub's private security advisory feature
instead of opening a public issue.

## Known upstream advisories

`npm audit` currently reports these upstream findings:

- **decode-uri-component <= 0.5.0** through `expo-router` and `query-string`
  (high). The fix requires `expo-router` 58 / Expo SDK 58. The app only parses
  local deep links, but this should be revisited on the next SDK upgrade.
- **minimatch 7.0.0 to 11.0.7** through `@expo/fingerprint` (moderate). This is
  a build-time dependency. The fix requires an Expo SDK change.

These packages are pinned by Expo SDK 57. Do not run `npm audit fix --force`;
it downgrades Expo or upgrades `expo-router` across a major version.
