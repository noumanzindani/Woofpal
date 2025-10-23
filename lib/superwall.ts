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

        // Try multiple approaches to force paywall presentation
        
        // Method 1: Use register with forced paywall
        try {
          const result = await Superwall.shared.register({
            placement: CAMPAIGN_TRIGGER,
            feature: () => {
              console.log('Feature accessed - forcing paywall presentation for new user');
              // Return false to force paywall presentation even if device has subscription
              return false;
            }
          });
          
          console.log('Paywall registration result:', result);
          if (result) {
            return true;
          }
        } catch (error) {
          console.log('Register method failed, trying alternative:', error);
        }

        // Method 2: Try direct paywall presentation if register fails
        try {
          if (typeof Superwall.shared.presentPaywall === 'function') {
            console.log('Trying direct paywall presentation');
            const result = await Superwall.shared.presentPaywall();
            console.log('Direct paywall result:', result);
            return result;
          }
        } catch (error) {
          console.log('Direct paywall presentation failed:', error);
        }

        // Method 3: Force paywall with specific placement
        try {
          if (typeof Superwall.shared.presentPaywall === 'function') {
            console.log('Trying paywall with placement');
            const result = await Superwall.shared.presentPaywall(CAMPAIGN_TRIGGER);
            console.log('Placement paywall result:', result);
            return result;
          }
        } catch (error) {
          console.log('Placement paywall failed:', error);
        }

        console.log('All paywall methods failed, returning false');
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

      // Try to clear device-level subscription cache
      try {
        // Force clear any cached subscription data
        if (typeof Superwall.shared.setUserAttributes === 'function') {
          await Superwall.shared.setUserAttributes({
            'subscription_status': 'inactive',
            'has_subscription': false,
            'device_subscription_cleared': true
          });
          console.log('Device subscription cache cleared');
        }
      } catch (error) {
        console.log('Could not clear device subscription cache:', error);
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
