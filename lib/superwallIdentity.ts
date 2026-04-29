import AsyncStorage from '@react-native-async-storage/async-storage';
import { safeSuperwallCall, getSafeSuperwallShared, safeCheckMethod } from './superwallSafe';

let superwallIdentitySet = false;

export async function ensureSuperwallIdentity(userId: string) {
  const shared = getSafeSuperwallShared();
  if (!shared || !safeCheckMethod(['shared', 'identify'])) {
    console.warn('[SuperwallIdentity] SDK not available, skipping identity');
    return;
  }

  await safeSuperwallCall(
    async () => {
      const lastUserId = await AsyncStorage.getItem('last_superwall_user_id');

      // Reset when user changed OR when there is no stored user (fresh login after logout).
      // The original `lastUserId && lastUserId !== userId` skipped the reset when
      // lastUserId was null, leaving the previous user's subscription state cached.
      if (!lastUserId || lastUserId !== userId) {
        console.log('[SuperwallIdentity] User changed or first login — resetting Superwall...');
        await AsyncStorage.removeItem('last_superwall_user_id');

        if (safeCheckMethod(['shared', 'reset'])) {
          const sw = getSafeSuperwallShared();
          if (sw) {
            await sw.reset();
            await new Promise(resolve => setTimeout(resolve, 500));
          }
        }
      }

      if (lastUserId !== userId) {
        const sw = getSafeSuperwallShared();
        if (sw && safeCheckMethod(['shared', 'identify'])) {
          await sw.identify({ userId });
        }
        if (sw && safeCheckMethod(['shared', 'setUserAttributes'])) {
          await sw.setUserAttributes({
            originalAppUserId: userId,
            userId: userId,
            appUserId: userId,
          });
        }
        await AsyncStorage.setItem('last_superwall_user_id', userId);
      }

      superwallIdentitySet = true;
    },
    'ensureSuperwallIdentity',
    undefined
  );
}

export async function syncSuperwallIdentityGuard(userId: string) {
  try {
    await ensureSuperwallIdentity(userId);
  } catch (error) {
    console.error('[SuperwallIdentity] Error syncing identity:', error);
  }
}

export function isSuperwallIdentitySet(): boolean {
  return superwallIdentitySet;
}

export async function resetSuperwallIdentityFlag() {
  superwallIdentitySet = false;
  await AsyncStorage.removeItem('last_superwall_user_id');
}
