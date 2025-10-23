import Superwall from '@superwall/react-native-superwall';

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
      if (typeof Superwall.configure !== 'function') {
        console.log('[Superwall] SDK not available, using fallback mode');
        this.isInitialized = true;
        return;
      }

      // Initialize Superwall with the API key
      await (Superwall as any).configure({ apiKey: SUPERWALL_API_KEY });
      this.isInitialized = true;
      console.log('[Superwall] Initialized successfully with API key:', SUPERWALL_API_KEY);
    } catch (error) {
      console.error('[Superwall] Failed to initialize, using fallback mode:', error);
      this.isInitialized = true; // Mark as initialized to use fallbacks
    }
  }

  public async presentPaywall(): Promise<boolean> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Check if Superwall is available and properly linked
      if (typeof (Superwall as any).present !== 'function' || !(Superwall as any).present) {
        console.log('[Superwall] SDK not available, simulating paywall presentation');
        return await this.simulatePaywall();
      }

      console.log('[Superwall] Presenting paywall with campaign:', CAMPAIGN_TRIGGER);
      const result = await (Superwall as any).present(CAMPAIGN_TRIGGER);
      console.log('[Superwall] Paywall presentation result:', result);
      return result.didPurchase;
    } catch (error) {
      console.error('[Superwall] Failed to present paywall, using fallback:', error);
      return await this.simulatePaywall();
    }
  }

  private async simulatePaywall(): Promise<boolean> {
    // This is a temporary simulation for testing
    console.log('[Superwall] Simulating paywall - user would see subscription options');
    console.log('[Superwall] Campaign trigger:', CAMPAIGN_TRIGGER);
    console.log('[Superwall] API Key:', SUPERWALL_API_KEY);
    
    // For testing purposes, we'll simulate a user choice
    // In a real app, you'd show a custom paywall UI
    return new Promise((resolve) => {
      // Simulate a brief delay like a real paywall
      setTimeout(() => {
        console.log('[Superwall] Simulated paywall closed - user subscribed');
        resolve(true); // Simulate successful subscription for testing
      }, 2000); // Increased delay to make it more realistic
    });
  }

  public async restorePurchases(): Promise<boolean> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      if (typeof (Superwall as any).restorePurchases !== 'function') {
        console.log('[Superwall] SDK not available, simulating restore purchases');
        return await this.simulateRestorePurchases();
      }

      const result = await (Superwall as any).restorePurchases();
      console.log('Restore purchases result:', result);
      return result.restored;
    } catch (error) {
      console.error('Failed to restore purchases, using fallback:', error);
      return await this.simulateRestorePurchases();
    }
  }

  private async simulateRestorePurchases(): Promise<boolean> {
    console.log('[Superwall] Simulating restore purchases');
    // For testing, simulate that no purchases were found
    return false;
  }

  public async setUserAttributes(attributes: Record<string, any>): Promise<void> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      if (typeof (Superwall as any).setUserAttributes !== 'function') {
        console.log('[Superwall] SDK not available, skipping user attributes');
        return;
      }

      await (Superwall as any).setUserAttributes(attributes);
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

      if (typeof (Superwall as any).identify !== 'function') {
        console.log('[Superwall] SDK not available, skipping user identification');
        return;
      }

      await (Superwall as any).identify(userId);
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

      await (Superwall as any).reset();
      console.log('Superwall reset');
    } catch (error) {
      console.error('Failed to reset Superwall:', error);
    }
  }
}

export const superwallService = SuperwallService.getInstance();
