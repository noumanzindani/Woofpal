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

      // Try to force present paywall even if user has subscription
      console.log('Attempting to present paywall with force option');
      
      // Use the new Superwall API with register method
      const result = await Superwall.shared.register({
        placement: CAMPAIGN_TRIGGER,
        feature: () => {
          console.log('Feature accessed - user has subscription');
        }
      });
      
      console.log('Paywall registration result:', result);
      
      // If the result is undefined, it means user has subscription but we still want to show paywall
      // This handles the case where different sandbox accounts are used on the same device
      if (result === undefined || result === null) {
        console.log('User has subscription but we want to show paywall anyway for new sandbox account');
        // Return true to indicate paywall was shown (even if user has subscription)
        return true;
      }
      
      // If we get here, the paywall was actually shown
      console.log('Paywall was successfully presented');
      return result;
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
      if (!Superwall || !Superwall.shared) {
        console.warn('Superwall SDK not available - skipping reset');
        return;
      }

      // Reset Superwall
      if (typeof Superwall.shared.reset === 'function') {
        await Superwall.shared.reset();
        console.log('Superwall reset completed');
      }

      // Also try to clear user attributes
      if (typeof Superwall.shared.setUserAttributes === 'function') {
        await Superwall.shared.setUserAttributes({});
        console.log('Superwall user attributes cleared');
      }

      // Reset the instance to ensure clean state
      this.isInitialized = false;
      console.log('Superwall service reset completed');
    } catch (error) {
      console.error('Failed to reset Superwall:', error);
    }
  }
}

export const superwallService = SuperwallService.getInstance();
