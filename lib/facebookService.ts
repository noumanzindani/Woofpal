import { Settings, AppEventsLogger } from 'react-native-fbsdk-next';

class FacebookService {
  private initialized = false;

  async initialize(): Promise<void> {
    try {
      if (this.initialized) return;

      // initializeSDK reads FacebookAppID/FacebookClientToken from native
      // config (Info.plist / AndroidManifest.xml) and triggers the iOS ATT
      // permission prompt automatically.
      await Settings.initializeSDK();

      Settings.setAutoLogAppEventsEnabled(true);
      Settings.setAdvertiserTrackingEnabled(true);

      this.initialized = true;
      AppEventsLogger.logEvent('fb_mobile_activate_app');
    } catch (error) {
      console.error('[FacebookService] Failed to initialize Facebook SDK:', error);
    }
  }

  logEvent(eventName: string, parameters?: Record<string, any>): void {
    if (!this.initialized) return;
    try {
      AppEventsLogger.logEvent(eventName, parameters || {});
    } catch (error) {
      console.error(`[FacebookService] logEvent ${eventName}:`, error);
    }
  }

  /**
   * Log a subscription purchase. Uses logPurchase so that revenue is
   * counted in ROAS / cost-per-purchase in Meta Ads Manager.
   */
  logSubscription(amount: number, currency: string = 'USD', parameters?: Record<string, any>): void {
    if (!this.initialized) return;
    try {
      // logPurchase is the standard Meta revenue event (feeds ROAS)
      AppEventsLogger.logPurchase(amount, currency, {
        ...parameters,
        fb_content_type: 'subscription',
      });
      // Subscribe is an additional standard Meta event for subscription funnels
      AppEventsLogger.logEvent('Subscribe', {
        ...parameters,
        fb_currency: currency,
        _valueToSum: amount,
      });
    } catch (error) {
      console.error('[FacebookService] logSubscription:', error);
    }
  }

  logPurchase(amount: number, currency: string = 'USD', parameters?: Record<string, any>): void {
    if (!this.initialized) return;
    try {
      AppEventsLogger.logPurchase(amount, currency, parameters || {});
    } catch (error) {
      console.error('[FacebookService] logPurchase:', error);
    }
  }

  setUserId(userId: string): void {
    if (!this.initialized) return;
    try {
      AppEventsLogger.setUserID(userId);
    } catch (error) {
      console.error('[FacebookService] setUserId:', error);
    }
  }

  clearUserId(): void {
    try {
      AppEventsLogger.clearUserID();
    } catch (error) {
      console.error('[FacebookService] clearUserId:', error);
    }
  }

  setUserData(userData: {
    email?: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: 'm' | 'f';
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  }): void {
    if (!this.initialized) return;
    try {
      AppEventsLogger.setUserData(userData);
    } catch (error) {
      console.error('[FacebookService] setUserData:', error);
    }
  }

  flush(): void {
    try {
      AppEventsLogger.flush();
    } catch (error) {
      console.error('[FacebookService] flush:', error);
    }
  }
}

export const facebookService = new FacebookService();
