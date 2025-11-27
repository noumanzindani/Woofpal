import Superwall from '@superwall/react-native-superwall';
import { superwallService } from './superwall';
import { safeSuperwallCall, getSafeSuperwallShared, safeCheckMethod } from './superwallSafe';

export async function showPaywall(placement: string): Promise<boolean> {
  try {
    console.log('🎯 [PaywallHelper] Showing paywall for placement:', placement);
    
    // Ensure SDK is initialized (especially important in Release)
    await superwallService.initialize();
    
    // Wait for Superwall.shared to become available (retry up to 5 times)
    let swShared = getSafeSuperwallShared();
    if (!swShared) {
      console.log('🎯 [PaywallHelper] Superwall.shared not immediately available, retrying...');
      for (let i = 0; i < 5; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        swShared = getSafeSuperwallShared();
        if (swShared) {
          console.log(`🎯 [PaywallHelper] Superwall.shared available after ${i + 1} retry(ies)`);
          break;
        }
      }
    }
    
    // Check if Superwall methods are available
    if (!swShared) {
      console.warn('🎯 [PaywallHelper] Superwall SDK not available - simulating paywall presentation');
      console.warn('🎯 [PaywallHelper] This may indicate a development build issue or missing native module');
      // Simulate paywall for development
      return new Promise<boolean>((resolve) => {
        setTimeout(() => {
          console.log('🎯 [PaywallHelper] Simulated paywall - user would see paywall here');
          resolve(false); // Return false to simulate user not purchasing
        }, 1000);
      });
    }
    
    // Attempt to force Superwall to treat this as a fresh subscription context
    // Use a single guarded call to avoid native errors in Release
    await safeSuperwallCall(
      async () => {
        if (safeCheckMethod(['shared', 'setSubscriptionStatus'])) {
          const sw = getSafeSuperwallShared();
          if (sw) {
            await sw.setSubscriptionStatus({ status: 'INACTIVE' });
            console.log('🎯 [PaywallHelper] Set subscription status to INACTIVE');
          }
        }
      },
      'setSubscriptionStatus',
      undefined
    );
    
    // Add a small delay to ensure subscription status is set
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Check if Superwall is properly configured
    console.log('🎯 [PaywallHelper] Superwall.shared available:', !!swShared);
    console.log('🎯 [PaywallHelper] Superwall.shared.register available:', safeCheckMethod(['shared', 'register']));
    console.log('🎯 [PaywallHelper] Superwall.shared.presentPaywall available:', safeCheckMethod(['shared', 'presentPaywall']));
    
    // Try different Superwall methods (prefer presentPaywall if available)
    if (safeCheckMethod(['shared', 'presentPaywall'])) {
      console.log('🎯 [PaywallHelper] Using presentPaywall method');
      const result = await safeSuperwallCall(
        async () => {
          const sw = getSafeSuperwallShared();
          if (!sw) return false;
          return await sw.presentPaywall(placement);
        },
        'presentPaywall',
        false
      );
      console.log('🎯 [PaywallHelper] Paywall presentation completed, result:', result);
      return result || false;
    } else if (safeCheckMethod(['shared', 'register'])) {
      console.log('🎯 [PaywallHelper] Using register method');
      console.log('🎯 [PaywallHelper] Registering placement:', placement);
      
      // Register the placement - this will show paywall if user doesn't have access
      const registerResult = await safeSuperwallCall(
        async () => {
          const sw = getSafeSuperwallShared();
          if (!sw) {
            console.warn('🎯 [PaywallHelper] Superwall.shared not available during register');
            return false;
          }
          // Register without feature callback - this will show paywall if needed
          await sw.register({ 
            placement,
            // Don't provide feature callback - we want paywall to show
          });
          console.log('🎯 [PaywallHelper] Register call completed successfully');
          return true;
        },
        'register',
        false // Return false on timeout/failure
      );
      
      if (!registerResult) {
        console.warn('🎯 [PaywallHelper] Register call failed or timed out - paywall did not show');
        return false;
      }
      
      console.log('🎯 [PaywallHelper] Paywall registration completed - paywall should have been shown');
      // IMPORTANT: register() doesn't return purchase status
      // Return true to indicate paywall was successfully shown
      // The caller should check subscription status after paywall closes to see if user purchased
      return true; // Paywall was shown successfully - caller should check subscription status
    } else if (safeCheckMethod(['presentPaywall'])) {
      console.log('🎯 [PaywallHelper] Using direct Superwall.presentPaywall method');
      const result = await safeSuperwallCall(
        async () => {
          return await (Superwall as any).presentPaywall(placement);
        },
        'direct presentPaywall',
        false
      );
      console.log('🎯 [PaywallHelper] Direct paywall presentation completed, result:', result);
      return result || false;
    } else {
      console.warn('🎯 [PaywallHelper] No valid Superwall method found');
      return false;
    }
  } catch (error: any) {
    console.error('🎯 [PaywallHelper] Error showing paywall:', error);
    return false;
  }
}

export async function forceSubscriptionReset() {
  // Early return if SDK is not available
  const swShared = getSafeSuperwallShared();
  if (!swShared || !safeCheckMethod(['shared', 'setSubscriptionStatus'])) {
    console.log('🔄 [PaywallHelper] setSubscriptionStatus not available, skipping');
    return;
  }

  await safeSuperwallCall(
    async () => {
      console.log('🔄 [PaywallHelper] Forcing subscription reset');
      // Double-check SDK is still available
      const currentSwShared = getSafeSuperwallShared();
      if (currentSwShared && safeCheckMethod(['shared', 'setSubscriptionStatus'])) {
        await currentSwShared.setSubscriptionStatus({ status: 'INACTIVE' });
        console.log('🔄 [PaywallHelper] Subscription reset completed');
      } else {
        console.log('🔄 [PaywallHelper] setSubscriptionStatus not available during operation');
      }
    },
    'setSubscriptionStatus (reset)',
    undefined
  );
}
