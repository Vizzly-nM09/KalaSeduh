import { Alert, Platform } from 'react-native';

export interface ConfirmDestructiveOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

const isWeb = Platform.OS === 'web';

export function confirmDestructive({
  title,
  message,
  confirmLabel = 'Hapus',
  cancelLabel = 'Batal',
}: ConfirmDestructiveOptions): Promise<boolean> {
  if (isWeb) {
    if (typeof window === 'undefined') {
      return Promise.resolve(false);
    }

    return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  }

  return new Promise((resolve) => {
    Alert.alert(
      title,
      message,
      [
        { text: cancelLabel, style: 'cancel', onPress: () => resolve(false) },
        { text: confirmLabel, style: 'destructive', onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) }
    );
  });
}

export function showMessage(title: string, message: string): void {
  if (isWeb) {
    if (typeof window !== 'undefined') {
      window.alert(`${title}\n\n${message}`);
    }
    return;
  }

  Alert.alert(title, message);
}

export function showError(title: string, message: string): void {
  showMessage(title, message);
}
