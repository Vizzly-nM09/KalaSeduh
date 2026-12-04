jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('react-native-reanimated', () => {
  const { View } = jest.requireActual('react-native');

  const createLayoutAnimation = () => {
    const animation = {
      duration: () => animation,
      delay: () => animation,
    };

    return animation;
  };

  return {
    __esModule: true,
    default: { View },
    useReducedMotion: () => false,
    FadeIn: createLayoutAnimation(),
    FadeInDown: createLayoutAnimation(),
    FadeOut: createLayoutAnimation(),
    LinearTransition: createLayoutAnimation(),
  };
});

jest.mock('lucide-react-native', () => {
  const MockIcon = () => null;
  const module = { __esModule: true } as Record<string, unknown>;

  return new Proxy(module, {
    get: (target, property) => target[property as string] ?? MockIcon,
  });
});
