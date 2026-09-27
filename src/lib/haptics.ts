// iOS kabuğunda dokunsal geri bildirim (Taptic Engine). Web'de no-op.
// Eklenti yalnızca native'de ve ilk kullanımda dinamik yüklenir.
import { hasNativePlugin } from '@/lib/pwa';

export type HapticKind = 'selection' | 'light' | 'medium' | 'success' | 'warning' | 'error';

let mod: Promise<typeof import('@capacitor/haptics')> | null = null;

export function haptic(kind: HapticKind): void {
  if (!hasNativePlugin('Haptics')) return;
  mod ??= import('@capacitor/haptics');
  void mod
    .then(({ Haptics, ImpactStyle, NotificationType }) => {
      switch (kind) {
        case 'selection':
          return Haptics.selectionChanged();
        case 'light':
          return Haptics.impact({ style: ImpactStyle.Light });
        case 'medium':
          return Haptics.impact({ style: ImpactStyle.Medium });
        case 'success':
          return Haptics.notification({ type: NotificationType.Success });
        case 'warning':
          return Haptics.notification({ type: NotificationType.Warning });
        case 'error':
          return Haptics.notification({ type: NotificationType.Error });
      }
    })
    .catch(() => {});
}
