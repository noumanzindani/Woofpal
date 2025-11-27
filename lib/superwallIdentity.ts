import AsyncStorage from '@react-native-async-storage/async-storage';
import Superwall from '@superwall/react-native-superwall';
import { safeSuperwallCall, getSafeSuperwallShared, safeCheckMethod } from './superwallSafe';

let superwallIdentitySet = false;

export async function ensureSuperwallIdentity(userId: string) {
  // Early return if SDK is not available - check before wrapping in safeSuperwallCall
  const swShared = getSafeSuperwallShared();
  if (!swShared || !safeCheckMethod(['shared', 'identify'])) {
    console.warn('🔄 [SuperwallIdentity] Superwall SDK not available - skipping identity management');
    return;
  }

  await safeSuperwallCall(
    async () => {
      console.log('🔄 [SuperwallIdentity] Ensuring identity for user:', userId);
      
      // Double-check SDK is still available (in case it changed)
      const currentSwShared = getSafeSuperwallShared();
      if (!currentSwShared || !safeCheckMethod(['shared', 'identify'])) {
        console.warn('🔄 [SuperwallIdentity] Superwall SDK not available during operation - aborting');
        return;
      }
      
      // Get the last user ID from AsyncStorage to detect user changes
      const lastUserId = await AsyncStorage.getItem('last_superwall_user_id');
      console.log('🔄 [SuperwallIdentity] Last Superwall user ID:', lastUserId);
      
      // If different user detected, perform aggressive reset
      if (lastUserId && lastUserId !== userId) {
        console.log('🔄 [SuperwallIdentity] Different user detected, performing aggressive reset...');
        // Avoid AsyncStorage.clear in Release to prevent unintended side effects
        await AsyncStorage.removeItem('last_superwall_user_id');
        
        // Single reset is sufficient; multiple resets can be unsafe across versions
        if (safeCheckMethod(['shared', 'reset'])) {
          await safeSuperwallCall(
            async () => {
              const sw = getSafeSuperwallShared();
              if (!sw) return;
              await sw.reset();
              await new Promise(resolve => setTimeout(resolve, 500));
            },
            'reset (identity change)',
            undefined
          );
        }
        
        // Force new identity
        await safeSuperwallCall(
          async () => {
            const sw = getSafeSuperwallShared();
            if (!sw || !safeCheckMethod(['shared', 'identify'])) return;
            await sw.identify({ userId });
          },
          'identify (identity change)',
          undefined
        );
        
        await safeSuperwallCall(
          async () => {
            const sw = getSafeSuperwallShared();
            if (!sw || !safeCheckMethod(['shared', 'setUserAttributes'])) return;
            await sw.setUserAttributes({
              originalAppUserId: userId,
              userId: userId,
              appUserId: userId,
            });
          },
          'setUserAttributes (identity change)',
          undefined
        );
        
        // Store the new user ID
        await AsyncStorage.setItem('last_superwall_user_id', userId);
        
        console.log('🔄 [SuperwallIdentity] Identity reset completed for user:', userId);
      } else if (!lastUserId) {
        // No current identity, set new one
        console.log('🔄 [SuperwallIdentity] No current identity, setting new identity for user:', userId);
        await safeSuperwallCall(
          async () => {
            const sw = getSafeSuperwallShared();
            if (!sw || !safeCheckMethod(['shared', 'identify'])) return;
            await sw.identify({ userId });
          },
          'identify (new)',
          undefined
        );
        
        await safeSuperwallCall(
          async () => {
            const sw = getSafeSuperwallShared();
            if (!sw || !safeCheckMethod(['shared', 'setUserAttributes'])) return;
            await sw.setUserAttributes({
              originalAppUserId: userId,
              userId: userId,
              appUserId: userId,
            });
          },
          'setUserAttributes (new)',
          undefined
        );
        
        // Store the user ID
        await AsyncStorage.setItem('last_superwall_user_id', userId);
      } else {
        console.log('🔄 [SuperwallIdentity] Same user, no reset needed');
      }
      
      superwallIdentitySet = true;
    },
    'ensureSuperwallIdentity',
    undefined
  );
}

export async function syncSuperwallIdentityGuard(userId: string) {
  try {
    console.log('🔄 [SuperwallIdentity] Syncing identity guard for user:', userId);
    await ensureSuperwallIdentity(userId);
  } catch (error) {
    console.error('❌ [SuperwallIdentity] Error syncing identity guard:', error);
  }
}

export function isSuperwallIdentitySet(): boolean {
  return superwallIdentitySet;
}

export async function resetSuperwallIdentityFlag() {
  superwallIdentitySet = false;
  // Clear the stored user ID when resetting
  await AsyncStorage.removeItem('last_superwall_user_id');
}
