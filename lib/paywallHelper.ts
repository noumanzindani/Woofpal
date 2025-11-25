import Superwall from '@superwall/react-native-superwall';
import { superwallService } from './superwall';
import { safeSuperwallCall, getSafeSuperwallShared, safeCheckMethod } from './superwallSafe';

export async function showPaywall(placement: string): Promise<boolean> {
  return safeSuperwallCall(
    async () => {
      console.log('🎯 [PaywallHelper] Showing paywall for placement:', placement);
      // Ensure SDK is initialized (especially important in Release)
      await superwallService.initialize();
      
      // Check if Superwall methods are available
      const swShared = getSafeSuperwallShared();
      if (!swShared) {
        console.warn('🎯 [PaywallHelper] Superwall SDK not available - simulating paywall presentation');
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
            await swShared.setSubscriptionStatus({ status: 'INACTIVE' });
            console.log('🎯 [PaywallHelper] Set subscription status to INACTIVE');
          }
        },
        'setSubscriptionStatus',
        undefined
      );
      
      // Then show paywall
      console.log('🎯 [PaywallHelper] Registering placement:', placement);
      
      // Add a small delay to ensure subscription status is set
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Check if Superwall is properly configured
      console.log('🎯 [PaywallHelper] Superwall.shared available:', !!swShared);
      console.log('🎯 [PaywallHelper] Superwall.shared.register available:', safeCheckMethod(['shared', 'register']));
      console.log('🎯 [PaywallHelper] Superwall.shared.presentPaywall available:', safeCheckMethod(['shared', 'presentPaywall']));
      
      // Try different Superwall methods (prefer presentPaywall if available)
      if (safeCheckMethod(['shared', 'presentPaywall'])) {
        console.log('🎯 [PaywallHelper] Using presentPaywall method');
        const result = await safeSuperwallCall(
          async () => await swShared.presentPaywall(placement),
          'presentPaywall',
          false
        );
        console.log('🎯 [PaywallHelper] Paywall presentation completed, result:', result);
        return result || false;
      } else if (safeCheckMethod(['shared', 'register'])) {
        console.log('🎯 [PaywallHelper] Using register method');
        const result = await safeSuperwallCall(
          async () => await swShared.register({ 
            placement, 
            feature: () => {
              console.log('🎯 [PaywallHelper] Feature accessed - user has subscription');
            }
          }),
          'register',
          null
        );
        console.log('🎯 [PaywallHelper] Paywall registration completed, result:', result);
        // SDK v2 register doesn't directly return purchase status; treat as not purchased
        return false;
      } else if (safeCheckMethod(['presentPaywall'])) {
        console.log('🎯 [PaywallHelper] Using direct Superwall.presentPaywall method');
        const result = await safeSuperwallCall(
          async () => await (Superwall as any).presentPaywall(placement),
          'direct presentPaywall',
          false
        );
        console.log('🎯 [PaywallHelper] Direct paywall presentation completed, result:', result);
        return result || false;
      } else {
        console.warn('🎯 [PaywallHelper] No valid Superwall method found');
        return false;
      }
    },
    'showPaywall',
    false
  );
}

export async function forceSubscriptionReset() {
  await safeSuperwallCall(
    async () => {
      console.log('🔄 [PaywallHelper] Forcing subscription reset');
      // Single guarded attempt only
      const swShared = getSafeSuperwallShared();
      if (swShared && safeCheckMethod(['shared', 'setSubscriptionStatus'])) {
        await safeSuperwallCall(
          async () => {
            await swShared.setSubscriptionStatus({ status: 'INACTIVE' });
            console.log('🔄 [PaywallHelper] Subscription reset completed');
          },
          'setSubscriptionStatus (reset)',
          undefined
        );
      } else {
        console.log('🔄 [PaywallHelper] setSubscriptionStatus not available, skipping');
      }
    },
    'forceSubscriptionReset',
    undefined
  );
}
