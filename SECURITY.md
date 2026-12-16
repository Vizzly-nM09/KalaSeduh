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

`npm audit` currently reports 11 upstream findings (3 high, 8 moderate):

- **decode-uri-component <= 0.5.0** through `expo-router` and `query-string`
  (high). The fix requires `expo-router` 58 / Expo SDK 58. The app only parses
  local deep links, but this should be revisited on the next SDK upgrade.
- **minimatch 7.0.0 to 11.0.9** through `@expo/fingerprint` and build tooling
  (moderate). These are build-time dependencies. The fix requires an Expo SDK
  change.
- **css-what 2.0.0 to 8.0.0** through `react-native-svg` and `lucide-react-native`
  (moderate, no fix available). The app does not accept untrusted CSS selectors.
- **semver 6.0.0 to 6.3.1 and 7.0.0 to 7.8.5** through Expo and React Native
  tooling (moderate). A non-breaking `npm audit fix` may update some nested
  copies; verify the lockfile and exports before shipping.

Most of these packages are pinned by Expo SDK 57. Do not run
`npm audit fix --force`; it downgrades Expo or upgrades `expo-router` across a
major version.
