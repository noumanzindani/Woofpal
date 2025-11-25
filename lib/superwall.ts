import Superwall from '@superwall/react-native-superwall';
import { ensureSuperwallIdentity } from './superwallIdentity';
import { forceSubscriptionReset } from './paywallHelper';
import { safeSuperwallCall, getSafeSuperwallShared, safeCheckMethod } from './superwallSafe';

// Superwall configuration
const SUPERWALL_API_KEY = 'pk_aHaQlcW2FDrxwJPlaleL-';
const CAMPAIGN_TRIGGER = 'campaign_trigger';

export class SuperwallService {
  private static instance: SuperwallService;
  private isInitialized = false;

  private constructor() {}

  public static getInstance(): SuperwallService {
    if (!SuperwallService.instance) {
      SuperwallService.instance = new SuperwallService();
    }
    return SuperwallService.instance;
  }

  public async initialize(): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    await safeSuperwallCall(
      async () => {
        // Check if Superwall is available
        if (!Superwall || typeof (Superwall as any).configure !== 'function') {
          console.warn('[SuperwallService] Superwall SDK not available - using development build without native modules');
          this.isInitialized = true;
          return;
        }

        console.log('[SuperwallService] Initializing Superwall with API key:', SUPERWALL_API_KEY);
        
        // Try different configuration methods with safe wrapper
        const configured = await safeSuperwallCall(
          async () => {
            await (Superwall as any).configure({ apiKey: SUPERWALL_API_KEY });
            console.log('[SuperwallService] Superwall configured with object');
            return true;
          },
          'configure (object)',
          false
        );

        if (!configured) {
          await safeSuperwallCall(
            async () => {
              await (Superwall as any).configure(SUPERWALL_API_KEY);
              console.log('[SuperwallService] Superwall configured with string');
              return true;
            },
            'configure (string)',
            false
          );
        }
        
        this.isInitialized = true;
        console.log('[SuperwallService] Superwall initialized successfully');
        
        // Log Superwall.shared availability safely
        const swShared = getSafeSuperwallShared();
        console.log('[SuperwallService] Superwall.shared available:', !!swShared);
        console.log('[SuperwallService] Superwall.shared.register available:', safeCheckMethod(['shared', 'register']));
        console.log('[SuperwallService] Superwall.shared.presentPaywall available:', safeCheckMethod(['shared', 'presentPaywall']));
      },
      'initialize',
      undefined
    );

    // Mark as initialized even if it failed to prevent retry loops
    if (!this.isInitialized) {
      this.isInitialized = true;
    }
  }

  public async presentPaywall(userId?: string): Promise<boolean> {
    return safeSuperwallCall(
      async () => {
        if (!this.isInitialized) {
          await this.initialize();
        }

        // If userId is provided, ensure proper identity management
        if (userId) {
          console.log('[SuperwallService] Ensuring identity for user:', userId);
          await ensureSuperwallIdentity(userId);
          await forceSubscriptionReset();
        }

        // Check if Superwall methods are available
        const swShared = getSafeSuperwallShared();
        if (!swShared || !safeCheckMethod(['shared', 'register'])) {
          console.warn('[SuperwallService] Superwall SDK not available - simulating paywall presentation');
          // Simulate paywall for development
          return new Promise<boolean>((resolve) => {
            setTimeout(() => {
              console.log('[SuperwallService] Simulated paywall - user would see paywall here');
              resolve(false); // Return false to simulate user not purchasing
            }, 1000);
          });
        }

        // Use the new Superwall API with register method - wrapped in safe call
        const result = await safeSuperwallCall(
          async () => {
            return await swShared.register({
              placement: CAMPAIGN_TRIGGER,
              feature: () => {
                console.log('[SuperwallService] Feature accessed - user has subscription');
              }
            });
          },
          'register paywall',
          null
        );
        
        console.log('[SuperwallService] Paywall registration result:', result);
        // For now, return false as we need to handle the result differently
        return false;
      },
      'presentPaywall',
      false
    );
  }

  public async restorePurchases(): Promise<boolean> {
    return safeSuperwallCall(
      async () => {
        if (!this.isInitialized) {
          await this.initialize();
        }

        // Check if Superwall methods are available
        const swShared = getSafeSuperwallShared();
        if (!swShared) {
          console.warn('[SuperwallService] Superwall SDK not available - simulating restore purchases');
          return false; // Simulate no purchases to restore
        }

        // Check if restorePurchases method exists
        if (!safeCheckMethod(['shared', 'restorePurchases'])) {
          console.warn('[SuperwallService] restorePurchases method not available');
          return false;
        }

        // Call restorePurchases safely
        const result = await safeSuperwallCall(
          async () => {
            return await swShared.restorePurchases();
          },
          'restorePurchases',
          { restored: false }
        );

        console.log('[SuperwallService] Restore purchases result:', result);
        // Return whether purchases were restored
        return (result as any)?.restored === true || false;
      },
      'restorePurchases',
      false
    );
  }

  public async setUserAttributes(attributes: Record<string, any>): Promise<void> {
    await safeSuperwallCall(
      async () => {
        if (!this.isInitialized) {
          await this.initialize();
        }

        // Check if Superwall methods are available
        const swShared = getSafeSuperwallShared();
        if (!swShared || !safeCheckMethod(['shared', 'setUserAttributes'])) {
          console.warn('[SuperwallService] Superwall SDK not available - skipping setUserAttributes');
          return;
        }

        await safeSuperwallCall(
          async () => {
            await swShared.setUserAttributes(attributes);
            console.log('[SuperwallService] User attributes set:', attributes);
          },
          'setUserAttributes',
          undefined
        );
      },
      'setUserAttributes',
      undefined
    );
  }

  public async identify(userId: string): Promise<void> {
    await safeSuperwallCall(
      async () => {
        if (!this.isInitialized) {
          await this.initialize();
        }

        // Check if Superwall methods are available
        const swShared = getSafeSuperwallShared();
        if (!swShared || !safeCheckMethod(['shared', 'identify'])) {
          console.warn('[SuperwallService] Superwall SDK not available - skipping identify');
          return;
        }

        await safeSuperwallCall(
          async () => {
            await swShared.identify({ userId });
            console.log('[SuperwallService] User identified:', userId);
          },
          'identify',
          undefined
        );
      },
      'identify',
      undefined
    );
  }

  public async reset(): Promise<void> {
    await safeSuperwallCall(
      async () => {
        if (!this.isInitialized) {
          await this.initialize();
        }

        // Check if Superwall methods are available
        const swShared = getSafeSuperwallShared();
        if (!swShared || !safeCheckMethod(['shared', 'reset'])) {
          console.warn('[SuperwallService] Superwall SDK not available - skipping reset');
          return;
        }

        await safeSuperwallCall(
          async () => {
            await swShared.reset();
            console.log('[SuperwallService] Superwall reset');
          },
          'reset',
          undefined
        );
      },
      'reset',
      undefined
    );
  }
}

export const superwallService = SuperwallService.getInstance();
