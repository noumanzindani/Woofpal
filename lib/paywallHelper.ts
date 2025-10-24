import Superwall from '@superwall/react-native-superwall';

export async function showPaywall(placement: string): Promise<boolean> {
  try {
    console.log('🎯 [PaywallHelper] Showing paywall for placement:', placement);
    
    // Check if Superwall methods are available
    if (!Superwall || typeof Superwall.shared?.register !== 'function') {
      console.warn('🎯 [PaywallHelper] Superwall SDK not available - simulating paywall presentation');
      // Simulate paywall for development
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log('🎯 [PaywallHelper] Simulated paywall - user would see paywall here');
          resolve(false); // Return false to simulate user not purchasing
        }, 1000);
      });
    }
    
    // CRITICAL: Force Superwall to treat this as a new subscription context
    console.log('🎯 [PaywallHelper] Forcing subscription status to INACTIVE');
    await Superwall.shared.setSubscriptionStatus('INACTIVE');
    
    // Try multiple parameter formats to ensure compatibility
    try {
      await Superwall.shared.setSubscriptionStatus({ status: 'INACTIVE' });
      console.log('🎯 [PaywallHelper] Set subscription status with object format');
    } catch (e) {
      try {
        await Superwall.shared.setSubscriptionStatus('INACTIVE');
        console.log('🎯 [PaywallHelper] Set subscription status with string format');
      } catch (e2) {
        await Superwall.shared.setSubscriptionStatus({ 
          status: 'INACTIVE', 
          entitlements: [] 
        });
        console.log('🎯 [PaywallHelper] Set subscription status with entitlements format');
      }
    }
    
    // Then show paywall
    console.log('🎯 [PaywallHelper] Registering placement:', placement);
    
    // Add a small delay to ensure subscription status is set
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check if Superwall is properly configured
    console.log('🎯 [PaywallHelper] Superwall.shared available:', !!Superwall.shared);
    console.log('🎯 [PaywallHelper] Superwall.shared.register available:', typeof Superwall.shared?.register);
    
    // Try different Superwall methods
    if (typeof Superwall.shared?.presentPaywall === 'function') {
      console.log('🎯 [PaywallHelper] Using presentPaywall method');
      const result = await Superwall.shared.presentPaywall(placement);
      console.log('🎯 [PaywallHelper] Paywall presentation completed, result:', result);
      return result || false;
    } else if (typeof Superwall.shared?.register === 'function') {
      console.log('🎯 [PaywallHelper] Using register method');
      const result = await Superwall.shared.register({ 
        placement, 
        feature: () => {
          console.log('🎯 [PaywallHelper] Feature accessed - user has subscription');
        }
      });
      console.log('🎯 [PaywallHelper] Paywall registration completed, result:', result);
      return false;
    } else if (typeof Superwall?.presentPaywall === 'function') {
      console.log('🎯 [PaywallHelper] Using direct Superwall.presentPaywall method');
      const result = await Superwall.presentPaywall(placement);
      console.log('🎯 [PaywallHelper] Direct paywall presentation completed, result:', result);
      return result || false;
    } else {
      console.warn('🎯 [PaywallHelper] No valid Superwall method found');
      return false;
    }
  } catch (error) {
    console.error('❌ [PaywallHelper] Error showing paywall:', error);
    return false;
  }
}

export async function forceSubscriptionReset() {
  try {
    console.log('🔄 [PaywallHelper] Forcing subscription reset');
    
    // Multiple attempts to ensure subscription status is reset
    await Superwall.shared.setSubscriptionStatus('INACTIVE');
    await new Promise(resolve => setTimeout(resolve, 500));
    await Superwall.shared.setSubscriptionStatus({ status: 'INACTIVE' });
    await new Promise(resolve => setTimeout(resolve, 500));
    await Superwall.shared.setSubscriptionStatus({ 
      status: 'INACTIVE', 
      entitlements: [] 
    });
    
    console.log('🔄 [PaywallHelper] Subscription reset completed');
  } catch (error) {
    console.error('❌ [PaywallHelper] Error forcing subscription reset:', error);
  }
}
