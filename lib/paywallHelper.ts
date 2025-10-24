import Superwall from '@superwall/react-native-superwall';

export async function showPaywall(placement: string) {
  try {
    console.log('🎯 [PaywallHelper] Showing paywall for placement:', placement);
    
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
    await Superwall.shared.register({ 
      placement, 
      feature: () => {
        console.log('🎯 [PaywallHelper] Feature accessed - user has subscription');
      }
    });
    
    console.log('🎯 [PaywallHelper] Paywall registration completed');
  } catch (error) {
    console.error('❌ [PaywallHelper] Error showing paywall:', error);
    throw error;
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
