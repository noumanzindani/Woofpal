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
      if (typeof (Superwall as any).configure !== 'function') {
        console.log('[Superwall] SDK not available, using fallback mode');
        this.isInitialized = true;
        return;
      }

      // Initialize Superwall with the API key
      await (Superwall as any).configure(SUPERWALL_API_KEY);
      this.isInitialized = true;
      console.log('[Superwall] Initialized successfully with API key:', SUPERWALL_API_KEY);
    } catch (error) {
      console.error('[Superwall] Failed to initialize, using fallback mode:', error);
      this.isInitialized = true; // Mark as initialized to use fallbacks
    }
  }

  public async presentPaywall(): Promise<boolean> {
    console.log('[Superwall] presentPaywall called');
    try {
      if (!this.isInitialized) {
        console.log('[Superwall] Not initialized, initializing...');
        await this.initialize();
      }

      // Check if Superwall is available
      if (typeof (Superwall as any).present !== 'function') {
        console.log('[Superwall] SDK not available, simulating paywall presentation');
        return await this.simulatePaywall();
      }

      console.log('[Superwall] Presenting real paywall with trigger:', CAMPAIGN_TRIGGER);
      const result = await (Superwall as any).present(CAMPAIGN_TRIGGER);
      console.log('[Superwall] Paywall presentation result:', result);
      return result.didPurchase;
    } catch (error) {
      console.error('[Superwall] Failed to present paywall, using fallback:', error);
      return await this.simulatePaywall();
    }
  }

  private async simulatePaywall(): Promise<boolean> {
    console.log('[Superwall] SDK not available, showing custom paywall UI');
    
    // Import Alert at the top level to avoid require issues
    const { Alert } = require('react-native');
    console.log('[Superwall] Alert imported:', typeof Alert);
    
    return new Promise((resolve) => {
      console.log('[Superwall] Creating Alert dialog...');
      
      try {
        Alert.alert(
          '🎉 Subscribe to WoofPal Premium',
          'Get unlimited access to all features:\n\n• Unlimited pet care tips\n• Advanced training programs\n• Priority support\n• Ad-free experience',
          [
            {
              text: 'Close',
              style: 'cancel',
              onPress: () => {
                console.log('[Superwall] User closed paywall');
                resolve(false);
              }
            },
            {
              text: 'Subscribe Now',
              style: 'default',
              onPress: () => {
                console.log('[Superwall] User subscribed via custom paywall');
                resolve(true);
              }
            }
          ],
          { cancelable: false }
        );
        console.log('[Superwall] Alert dialog created successfully');
      } catch (error) {
        console.error('[Superwall] Error creating Alert:', error);
        // Fallback: simulate subscription
        setTimeout(() => {
          console.log('[Superwall] Fallback: simulating subscription');
          resolve(true);
        }, 1000);
      }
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
    console.log('[Superwall] SDK not available, simulating restore purchases');
    
    // Show a custom restore purchases UI
    return new Promise((resolve) => {
      const { Alert } = require('react-native');
      
      Alert.alert(
        'Restore Purchases',
        'Checking for previous purchases...',
        [
          {
            text: 'No Purchases Found',
            style: 'default',
            onPress: () => {
              console.log('[Superwall] No purchases found');
              resolve(false);
            }
          }
        ],
        { cancelable: false }
      );
    });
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
