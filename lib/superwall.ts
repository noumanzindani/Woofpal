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
      await Superwall.configure(SUPERWALL_API_KEY);
      this.isInitialized = true;
      console.log('Superwall initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Superwall:', error);
      throw error;
    }
  }

  public async presentPaywall(): Promise<boolean> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Check if Superwall is available
      if (typeof Superwall.present !== 'function') {
        console.log('[Superwall] SDK not available, simulating paywall presentation');
        // Simulate paywall for testing - user can choose to subscribe or not
        return await this.simulatePaywall();
      }

      const result = await Superwall.present(CAMPAIGN_TRIGGER);
      console.log('Paywall presentation result:', result);
      return result.didPurchase;
    } catch (error) {
      console.error('Failed to present paywall:', error);
      return false;
    }
  }

  private async simulatePaywall(): Promise<boolean> {
    // This is a temporary simulation for testing
    // In a real app, you'd show a custom paywall UI
    console.log('[Superwall] Simulating paywall - user would see subscription options');
    console.log('[Superwall] For testing: assuming user subscribes');
    return true; // Simulate successful subscription for testing
  }

  public async restorePurchases(): Promise<boolean> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const result = await Superwall.restorePurchases();
      console.log('Restore purchases result:', result);
      return result.restored;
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

      if (typeof Superwall.setUserAttributes !== 'function') {
        console.log('[Superwall] SDK not available, skipping user attributes');
        return;
      }

      await Superwall.setUserAttributes(attributes);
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

      if (typeof Superwall.identify !== 'function') {
        console.log('[Superwall] SDK not available, skipping user identification');
        return;
      }

      await Superwall.identify(userId);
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

      await Superwall.reset();
      console.log('Superwall reset');
    } catch (error) {
      console.error('Failed to reset Superwall:', error);
    }
  }
}

export const superwallService = SuperwallService.getInstance();
