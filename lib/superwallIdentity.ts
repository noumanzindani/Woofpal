import AsyncStorage from '@react-native-async-storage/async-storage';
import Superwall from '@superwall/react-native-superwall';

let superwallIdentitySet = false;

export async function ensureSuperwallIdentity(userId: string) {
  try {
    console.log('🔄 [SuperwallIdentity] Ensuring identity for user:', userId);
    
    // Get current Superwall user ID
    const currentSuperwallUserId = await Superwall.shared.getUserId();
    console.log('🔄 [SuperwallIdentity] Current Superwall user ID:', currentSuperwallUserId);
    
    // If different user detected, perform aggressive reset
    if (currentSuperwallUserId && currentSuperwallUserId !== userId) {
      console.log('🔄 [SuperwallIdentity] Different user detected, performing aggressive reset...');
      
      // Clear all cached data
      await AsyncStorage.clear();
      
      // Multiple reset calls with delays
      await Superwall.shared.reset();
      await new Promise(resolve => setTimeout(resolve, 1000));
      await Superwall.shared.reset();
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Force new identity
      await Superwall.shared.identify({ userId });
      await Superwall.shared.setUserAttributes({
        originalAppUserId: userId,
        userId: userId,
        appUserId: userId,
      });
      
      console.log('🔄 [SuperwallIdentity] Identity reset completed for user:', userId);
    } else if (!currentSuperwallUserId) {
      // No current identity, set new one
      console.log('🔄 [SuperwallIdentity] No current identity, setting new identity for user:', userId);
      await Superwall.shared.identify({ userId });
      await Superwall.shared.setUserAttributes({
        originalAppUserId: userId,
        userId: userId,
        appUserId: userId,
      });
    } else {
      console.log('🔄 [SuperwallIdentity] Same user, no reset needed');
    }
    
    superwallIdentitySet = true;
  } catch (error) {
    console.error('❌ [SuperwallIdentity] Error ensuring identity:', error);
  }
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

export function resetSuperwallIdentityFlag() {
  superwallIdentitySet = false;
}
