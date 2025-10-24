import Superwall from '@superwall/react-native-superwall';
import { ensureSuperwallIdentity } from './superwallIdentity';
import { forceSubscriptionReset } from './paywallHelper';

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

    try {
      // Check if Superwall is available
      if (!Superwall || typeof Superwall.configure !== 'function') {
        console.warn('Superwall SDK not available - using development build without native modules');
        this.isInitialized = true;
        return;
      }

      console.log('[SuperwallService] Initializing Superwall with API key:', SUPERWALL_API_KEY);
      
      // Try different configuration methods
      try {
        await Superwall.configure({ apiKey: SUPERWALL_API_KEY });
        console.log('[SuperwallService] Superwall configured with object');
      } catch (e1) {
        try {
          await Superwall.configure(SUPERWALL_API_KEY);
          console.log('[SuperwallService] Superwall configured with string');
        } catch (e2) {
          console.error('[SuperwallService] Failed to configure Superwall:', e2);
          throw e2;
        }
      }
      
      this.isInitialized = true;
      console.log('[SuperwallService] Superwall initialized successfully');
      
      // Log Superwall.shared availability
      console.log('[SuperwallService] Superwall.shared available:', !!Superwall.shared);
      console.log('[SuperwallService] Superwall.shared.register available:', typeof Superwall.shared?.register);
      console.log('[SuperwallService] Superwall.shared.presentPaywall available:', typeof Superwall.shared?.presentPaywall);
    } catch (error) {
      console.error('[SuperwallService] Failed to initialize Superwall:', error);
      // Don't throw error in development - just log it
      this.isInitialized = true;
    }
  }

  public async presentPaywall(userId?: string): Promise<boolean> {
    try {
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
      if (!Superwall || typeof Superwall.shared?.register !== 'function') {
        console.warn('Superwall SDK not available - simulating paywall presentation');
        // Simulate paywall for development
        return new Promise((resolve) => {
          setTimeout(() => {
            console.log('Simulated paywall - user would see paywall here');
            resolve(false); // Return false to simulate user not purchasing
          }, 1000);
        });
      }

      // Use the new Superwall API with register method
      const result = await Superwall.shared.register({
        placement: CAMPAIGN_TRIGGER,
        feature: () => {
          console.log('Feature accessed - user has subscription');
        }
      });
      
      console.log('Paywall registration result:', result);
      // For now, return false as we need to handle the result differently
      return false;
    } catch (error) {
      console.error('Failed to present paywall:', error);
      return false;
    }
  }

  public async restorePurchases(): Promise<boolean> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Check if Superwall methods are available
      if (!Superwall || !Superwall.shared) {
        console.warn('Superwall SDK not available - simulating restore purchases');
        return false; // Simulate no purchases to restore
      }

      // Superwall handles purchases automatically, so we just return false
      // The actual purchase restoration is handled by the SDK internally
      console.log('Restore purchases - handled by Superwall SDK');
      return false;
    } catch (error) {
      console.error('Failed to restore purchases:', error);
      return false;
    }
  }

  public async setUserAttributes(attributes: Record<string, any>): Promise<void> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Check if Superwall methods are available
      if (!Superwall || !Superwall.shared || typeof Superwall.shared.setUserAttributes !== 'function') {
        console.warn('Superwall SDK not available - skipping setUserAttributes');
        return;
      }

      await Superwall.shared.setUserAttributes(attributes);
      console.log('User attributes set:', attributes);
    } catch (error) {
      console.error('Failed to set user attributes:', error);
    }
  }

  public async identify(userId: string): Promise<void> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Check if Superwall methods are available
      if (!Superwall || !Superwall.shared || typeof Superwall.shared.identify !== 'function') {
        console.warn('Superwall SDK not available - skipping identify');
        return;
      }

      await Superwall.shared.identify({ userId });
      console.log('User identified:', userId);
    } catch (error) {
      console.error('Failed to identify user:', error);
    }
  }

  public async reset(): Promise<void> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Check if Superwall methods are available
      if (!Superwall || !Superwall.shared || typeof Superwall.shared.reset !== 'function') {
        console.warn('Superwall SDK not available - skipping reset');
        return;
      }

      await Superwall.shared.reset();
      console.log('Superwall reset');
    } catch (error) {
      console.error('Failed to reset Superwall:', error);
    }
  }
}

export const superwallService = SuperwallService.getInstance();
