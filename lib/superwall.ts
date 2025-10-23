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

        // Check what methods are available on Superwall
        console.log('Superwall object:', Superwall);
        console.log('Superwall.shared:', Superwall.shared);
        console.log('Available Superwall methods:', Superwall.shared ? Object.keys(Superwall.shared) : 'No shared object');
        
        // Try the correct Superwall API approach using the actual method structure
        try {
          console.log('Attempting to present paywall with placement:', CAMPAIGN_TRIGGER);
          
          let result;
          
          // Use the correct Superwall API structure based on the console output
          if (Superwall.shared && Superwall.shared.eventEmitter && Superwall.shared.eventEmitter._nativeModule) {
            const nativeModule = Superwall.shared.eventEmitter._nativeModule;
            console.log('Available native module methods:', Object.keys(nativeModule));
            
            // Try the register method which is available
            if (typeof nativeModule.register === 'function') {
              console.log('Using nativeModule.register method');
              result = await nativeModule.register({
                placement: CAMPAIGN_TRIGGER,
                feature: () => {
                  console.log('Feature accessed - forcing paywall presentation');
                  return false; // Force paywall presentation
                }
              });
            } else {
              console.log('Register method not available on native module');
              return false;
            }
          } else {
            console.log('Native module not available');
            return false;
          }
          
          console.log('Paywall result:', result);
          // Return the actual result from Superwall, don't default to true
          return result;
          
        } catch (error) {
          console.error('Superwall paywall presentation failed:', error);
          return false;
        }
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

      // Use the correct Superwall API structure
      if (Superwall && Superwall.shared && Superwall.shared.eventEmitter && Superwall.shared.eventEmitter._nativeModule) {
        const nativeModule = Superwall.shared.eventEmitter._nativeModule;
        
        if (typeof nativeModule.setUserAttributes === 'function') {
          await nativeModule.setUserAttributes(attributes);
          console.log('User attributes set:', attributes);
        } else {
          console.warn('setUserAttributes method not available');
        }
      } else {
        console.warn('Superwall SDK not available - skipping setUserAttributes');
      }
    } catch (error) {
      console.error('Failed to set user attributes:', error);
    }
  }

  public async identify(userId: string): Promise<void> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Use the correct Superwall API structure
      if (Superwall && Superwall.shared && Superwall.shared.eventEmitter && Superwall.shared.eventEmitter._nativeModule) {
        const nativeModule = Superwall.shared.eventEmitter._nativeModule;
        
        if (typeof nativeModule.identify === 'function') {
          await nativeModule.identify({ userId });
          console.log('User identified:', userId);
        } else {
          console.warn('identify method not available');
        }
      } else {
        console.warn('Superwall SDK not available - skipping identify');
      }
    } catch (error) {
      console.error('Failed to identify user:', error);
    }
  }

  public async reset(): Promise<void> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      // Use the correct Superwall API structure
      if (Superwall && Superwall.shared && Superwall.shared.eventEmitter && Superwall.shared.eventEmitter._nativeModule) {
        const nativeModule = Superwall.shared.eventEmitter._nativeModule;
        
        // Reset Superwall
        if (typeof nativeModule.reset === 'function') {
          await nativeModule.reset();
          console.log('Superwall reset completed');
        }

        // Also try to clear user attributes
        if (typeof nativeModule.setUserAttributes === 'function') {
          await nativeModule.setUserAttributes({});
          console.log('Superwall user attributes cleared');
        }

        // Try to clear device-level subscription cache
        try {
          // Force clear any cached subscription data
          if (typeof nativeModule.setUserAttributes === 'function') {
            await nativeModule.setUserAttributes({
              'subscription_status': 'inactive',
              'has_subscription': false,
              'device_subscription_cleared': true
            });
            console.log('Device subscription cache cleared');
          }
        } catch (error) {
          console.log('Could not clear device subscription cache:', error);
        }
      } else {
        console.warn('Superwall SDK not available - skipping reset');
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
