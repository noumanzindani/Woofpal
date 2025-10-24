import AsyncStorage from '@react-native-async-storage/async-storage';
import Superwall from '@superwall/react-native-superwall';

let superwallIdentitySet = false;

export async function ensureSuperwallIdentity(userId: string) {
  try {
    console.log('🔄 [SuperwallIdentity] Ensuring identity for user:', userId);
    
    // Check if Superwall methods are available
    if (!Superwall || typeof Superwall.shared?.identify !== 'function') {
      console.warn('🔄 [SuperwallIdentity] Superwall SDK not available - skipping identity management');
      return;
    }
    
    // Get the last user ID from AsyncStorage to detect user changes
    const lastUserId = await AsyncStorage.getItem('last_superwall_user_id');
    console.log('🔄 [SuperwallIdentity] Last Superwall user ID:', lastUserId);
    
    // If different user detected, perform aggressive reset
    if (lastUserId && lastUserId !== userId) {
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
      
      // Store the new user ID
      await AsyncStorage.setItem('last_superwall_user_id', userId);
      
      console.log('🔄 [SuperwallIdentity] Identity reset completed for user:', userId);
    } else if (!lastUserId) {
      // No current identity, set new one
      console.log('🔄 [SuperwallIdentity] No current identity, setting new identity for user:', userId);
      await Superwall.shared.identify({ userId });
      await Superwall.shared.setUserAttributes({
        originalAppUserId: userId,
        userId: userId,
        appUserId: userId,
      });
      
      // Store the user ID
      await AsyncStorage.setItem('last_superwall_user_id', userId);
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

export async function resetSuperwallIdentityFlag() {
  superwallIdentitySet = false;
  // Clear the stored user ID when resetting
  await AsyncStorage.removeItem('last_superwall_user_id');
}
