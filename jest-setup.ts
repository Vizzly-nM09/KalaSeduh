jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('react-native-reanimated', () => {
  const Reanimated = jest.requireActual('react-native-reanimated/mock');
  const animation = {
    duration: () => animation,
    delay: () => animation,
  };
  return {
    ...Reanimated,
    useReducedMotion: () => false,
    FadeIn: animation,
    FadeInDown: animation,
    FadeOut: animation,
    LinearTransition: animation,
  };
});
