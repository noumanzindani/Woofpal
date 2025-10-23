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
      if (!Superwall || typeof Superwall.configure !== 'function') {
        console.warn('Superwall SDK not available - using development build without native modules');
        this.isInitialized = true;
        return;
      }

      await Superwall.configure(SUPERWALL_API_KEY);
      this.isInitialized = true;
      console.log('Superwall initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Superwall:', error);
      // Don't throw error in development - just log it
      this.isInitialized = true;
    }
  }

  public async presentPaywall(): Promise<boolean> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Check if Superwall methods are available
      if (!Superwall || typeof Superwall.present !== 'function') {
        console.warn('Superwall SDK not available - simulating paywall presentation');
        // Simulate paywall for development
        return new Promise((resolve) => {
          setTimeout(() => {
            console.log('Simulated paywall - user would see paywall here');
            resolve(false); // Return false to simulate user not purchasing
          }, 1000);
        });
      }

      const result = await Superwall.present(CAMPAIGN_TRIGGER);
      console.log('Paywall presentation result:', result);
      return result.didPurchase;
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
      if (!Superwall || typeof Superwall.restorePurchases !== 'function') {
        console.warn('Superwall SDK not available - simulating restore purchases');
        return false; // Simulate no purchases to restore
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

      // Check if Superwall methods are available
      if (!Superwall || typeof Superwall.setUserAttributes !== 'function') {
        console.warn('Superwall SDK not available - skipping setUserAttributes');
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

      // Check if Superwall methods are available
      if (!Superwall || typeof Superwall.identify !== 'function') {
        console.warn('Superwall SDK not available - skipping identify');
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

      // Check if Superwall methods are available
      if (!Superwall || typeof Superwall.reset !== 'function') {
        console.warn('Superwall SDK not available - skipping reset');
        return;
      }

      await Superwall.reset();
      console.log('Superwall reset');
    } catch (error) {
      console.error('Failed to reset Superwall:', error);
    }
  }
}

export const superwallService = SuperwallService.getInstance();
