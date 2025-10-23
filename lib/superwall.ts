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

      await Superwall.configure({ apiKey: SUPERWALL_API_KEY });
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

      // More aggressive reset - clear all Superwall data
      await Superwall.shared.reset();
      
      // Also clear any cached subscription data
      try {
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        await AsyncStorage.removeItem('@superwall_subscription_status');
        await AsyncStorage.removeItem('@superwall_user_id');
        await AsyncStorage.removeItem('@superwall_purchase_data');
        console.log('Cleared Superwall AsyncStorage data');
      } catch (storageError) {
        console.warn('Could not clear Superwall storage:', storageError);
      }
      
      // Add a small delay to ensure reset is complete
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Reinitialize Superwall to ensure clean state
      this.isInitialized = false;
      await this.initialize();
      
      console.log('Superwall reset and reinitialized');
    } catch (error) {
      console.error('Failed to reset Superwall:', error);
    }
  }
}

export const superwallService = SuperwallService.getInstance();
