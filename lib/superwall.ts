import { Platform } from 'react-native';
import { ensureSuperwallIdentity } from './superwallIdentity';
import { forceSubscriptionReset } from './paywallHelper';
import { safeSuperwallCall, getSafeSuperwallShared, safeCheckMethod } from './superwallSafe';

// TODO: Replace with your Superwall sandbox key from https://superwall.com/dashboard
const SUPERWALL_SANDBOX_KEY = 'YOUR_SANDBOX_KEY_HERE';
const SUPERWALL_PRODUCTION_KEY = 'pk_aHaQlcW2FDrxwJPlaleL-';
// Use production key in dev until a sandbox key is configured
const SUPERWALL_API_KEY = SUPERWALL_SANDBOX_KEY !== 'YOUR_SANDBOX_KEY_HERE'
  ? (__DEV__ ? SUPERWALL_SANDBOX_KEY : SUPERWALL_PRODUCTION_KEY)
  : SUPERWALL_PRODUCTION_KEY;
const CAMPAIGN_TRIGGER = 'campaign_trigger';

export class SuperwallService {
  private static instance: SuperwallService;
  private isInitialized = false;
  private initPromise: Promise<void> | null = null;

  private constructor() {}

  public static getInstance(): SuperwallService {
    if (!SuperwallService.instance) {
      SuperwallService.instance = new SuperwallService();
    }
    return SuperwallService.instance;
  }

  public async initialize(): Promise<void> {
    if (this.isInitialized) return;
    // Prevent concurrent initialization
    if (this.initPromise) return this.initPromise;

    this.initPromise = this._doInitialize();
    try {
      await this.initPromise;
    } finally {
      this.initPromise = null;
    }
  }

  private async _doInitialize(): Promise<void> {
    if (Platform.OS === 'web') {
      console.warn('[SuperwallService] Not supported on web');
      this.isInitialized = true;
      return;
    }

    try {
      // Lazy-load the module to avoid top-level native crashes
      let SW: any;
      try {
        SW = require('@superwall/react-native-superwall').default;
      } catch (e) {
        console.warn('[SuperwallService] Native module not available:', e);
        this.isInitialized = true;
        return;
      }

      if (!SW || typeof SW.configure !== 'function') {
        console.warn('[SuperwallService] Superwall.configure not available');
        this.isInitialized = true;
        return;
      }

      console.log('[SuperwallService] Configuring Superwall...');
      await SW.configure({ apiKey: SUPERWALL_API_KEY });

      // Wait for shared instance to become available
      for (let i = 0; i < 15; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const shared = getSafeSuperwallShared();
        if (shared) {
          console.log('[SuperwallService] Superwall ready after', (i + 1) * 500, 'ms');
          break;
        }
      }

      this.isInitialized = true;
      console.log('[SuperwallService] Initialized, shared available:', !!getSafeSuperwallShared());
    } catch (error) {
      console.warn('[SuperwallService] Initialization error:', error);
      this.isInitialized = true; // Prevent retry loops
    }
  }

  public async presentPaywall(userId?: string): Promise<boolean> {
    return safeSuperwallCall(
      async () => {
        await this.initialize();

        if (userId) {
          await ensureSuperwallIdentity(userId);
          await forceSubscriptionReset();
        }

        const shared = getSafeSuperwallShared();
        if (!shared) {
          console.warn('[SuperwallService] SDK not available for paywall');
          return false;
        }

        if (safeCheckMethod(['shared', 'register'])) {
          await shared.register({
            placement: CAMPAIGN_TRIGGER,
            feature: () => {
              console.log('[SuperwallService] Feature accessed - user has subscription');
            },
          });
          return true;
        }

        console.warn('[SuperwallService] No paywall method available');
        return false;
      },
      'presentPaywall',
      false
    );
  }

  public async restorePurchases(): Promise<boolean> {
    return safeSuperwallCall(
      async () => {
        await this.initialize();
        const shared = getSafeSuperwallShared();
        if (!shared || !safeCheckMethod(['shared', 'restorePurchases'])) return false;
        const result = await shared.restorePurchases();
        return (result as any)?.restored === true;
      },
      'restorePurchases',
      false
    );
  }

  public async setUserAttributes(attributes: Record<string, any>): Promise<void> {
    await safeSuperwallCall(
      async () => {
        await this.initialize();
        const shared = getSafeSuperwallShared();
        if (!shared || !safeCheckMethod(['shared', 'setUserAttributes'])) return;
        await shared.setUserAttributes(attributes);
      },
      'setUserAttributes',
      undefined
    );
  }

  public async identify(userId: string): Promise<void> {
    await safeSuperwallCall(
      async () => {
        await this.initialize();
        const shared = getSafeSuperwallShared();
        if (!shared || !safeCheckMethod(['shared', 'identify'])) return;
        await shared.identify({ userId });
      },
      'identify',
      undefined
    );
  }

  public async reset(): Promise<void> {
    await safeSuperwallCall(
      async () => {
        await this.initialize();
        const shared = getSafeSuperwallShared();
        if (!shared || !safeCheckMethod(['shared', 'reset'])) return;
        await shared.reset();
      },
      'reset',
      undefined
    );
  }
}

export const superwallService = SuperwallService.getInstance();
