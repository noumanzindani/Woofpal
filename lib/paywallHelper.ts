import { superwallService } from './superwall';
import { safeSuperwallCall, getSafeSuperwallShared, safeCheckMethod } from './superwallSafe';

export async function showPaywall(
  placement: string,
  onFeatureAccess?: () => void | Promise<void>
): Promise<boolean> {
  try {
    console.log('[PaywallHelper] Showing paywall for placement:', placement);

    await superwallService.initialize();

    const shared = getSafeSuperwallShared();
    if (!shared) {
      console.warn('[PaywallHelper] Superwall SDK not available');
      return false;
    }

    // Set subscription status to INACTIVE so the paywall is shown
    await safeSuperwallCall(
      async () => {
        const sw = getSafeSuperwallShared();
        if (sw && safeCheckMethod(['shared', 'setSubscriptionStatus'])) {
          await sw.setSubscriptionStatus({ status: 'INACTIVE' });
        }
      },
      'setSubscriptionStatus',
      undefined
    );

    await new Promise(resolve => setTimeout(resolve, 300));

    // Try register method (preferred for Superwall v2+)
    if (safeCheckMethod(['shared', 'register'])) {
      const result = await safeSuperwallCall(
        async () => {
          const sw = getSafeSuperwallShared();
          if (!sw) return false;
          await sw.register({
            placement,
            feature: onFeatureAccess
              ? () => { Promise.resolve(onFeatureAccess()).catch(e => console.error('[PaywallHelper] onFeatureAccess error:', e)); }
              : undefined,
          });
          return true;
        },
        'register',
        false
      );
      return result;
    }

    // Fallback to presentPaywall
    if (safeCheckMethod(['shared', 'presentPaywall'])) {
      const result = await safeSuperwallCall(
        async () => {
          const sw = getSafeSuperwallShared();
          if (!sw) return false;
          return await sw.presentPaywall(placement);
        },
        'presentPaywall',
        false
      );
      return result || false;
    }

    console.warn('[PaywallHelper] No valid Superwall method found');
    return false;
  } catch (error) {
    console.error('[PaywallHelper] Error showing paywall:', error);
    return false;
  }
}

export async function forceSubscriptionReset() {
  await safeSuperwallCall(
    async () => {
      const shared = getSafeSuperwallShared();
      if (shared && safeCheckMethod(['shared', 'setSubscriptionStatus'])) {
        await shared.setSubscriptionStatus({ status: 'INACTIVE' });
      }
    },
    'forceSubscriptionReset',
    undefined
  );
}
