import { Settings, AppEventsLogger } from 'react-native-fbsdk-next';
import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Facebook App ID - Replace with your actual Facebook App ID
// You can get this from https://developers.facebook.com/apps/
const FACEBOOK_APP_ID = Constants.expoConfig?.extra?.facebookAppId || '';

// Facebook Client Token - Optional but recommended for server-side API calls
const FACEBOOK_CLIENT_TOKEN = Constants.expoConfig?.extra?.facebookClientToken || '';

class FacebookService {
  private initialized = false;

  /**
   * Initialize Facebook SDK
   * Call this once when the app starts
   */
  async initialize(): Promise<void> {
    try {
      if (this.initialized) {
        console.log('[FacebookService] Already initialized');
        return;
      }

      if (!FACEBOOK_APP_ID) {
        console.warn('[FacebookService] Facebook App ID not configured. Please add it to app.json extra.facebookAppId');
        return;
      }

      // Set Facebook App ID
      Settings.setAppID(FACEBOOK_APP_ID);
      
      // Set Facebook Client Token if available
      if (FACEBOOK_CLIENT_TOKEN) {
        Settings.setClientToken(FACEBOOK_CLIENT_TOKEN);
      }

      // Enable auto-logging of events
      Settings.setAdvertiserTrackingEnabled(true);
      
      // Enable automatic event collection
      Settings.setAutoLogAppEventsEnabled(true);

      this.initialized = true;
      console.log('[FacebookService] Facebook SDK initialized successfully');
      
      // Log app activation event
      this.logEvent('fb_mobile_activate_app');
    } catch (error) {
      console.error('[FacebookService] Failed to initialize Facebook SDK:', error);
    }
  }

  /**
   * Log a custom event to Facebook Events Manager
   * @param eventName - Name of the event (e.g., 'purchase', 'signup', 'view_content')
   * @param parameters - Optional parameters to send with the event
   */
  logEvent(eventName: string, parameters?: Record<string, any>): void {
    try {
      if (!this.initialized) {
        console.warn('[FacebookService] SDK not initialized. Call initialize() first.');
        return;
      }

      if (!eventName) {
        console.warn('[FacebookService] Event name is required');
        return;
      }

      // Log the event
      AppEventsLogger.logEvent(eventName, parameters || {});
      
      console.log(`[FacebookService] Event logged: ${eventName}`, parameters || {});
    } catch (error) {
      console.error(`[FacebookService] Failed to log event ${eventName}:`, error);
    }
  }

  /**
   * Log a purchase event
   * @param amount - Purchase amount
   * @param currency - Currency code (e.g., 'USD', 'EUR')
   * @param parameters - Additional parameters
   */
  logPurchase(amount: number, currency: string = 'USD', parameters?: Record<string, any>): void {
    try {
      if (!this.initialized) {
        console.warn('[FacebookService] SDK not initialized. Call initialize() first.');
        return;
      }

      AppEventsLogger.logPurchase(amount, currency, parameters || {});
      console.log(`[FacebookService] Purchase logged: ${amount} ${currency}`, parameters || {});
    } catch (error) {
      console.error('[FacebookService] Failed to log purchase:', error);
    }
  }

  /**
   * Log a subscription event
   * @param amount - Subscription amount
   * @param currency - Currency code (e.g., 'USD', 'EUR')
   * @param parameters - Additional parameters (e.g., { subscription_period: 'monthly' })
   */
  logSubscription(amount: number, currency: string = 'USD', parameters?: Record<string, any>): void {
    try {
      if (!this.initialized) {
        console.warn('[FacebookService] SDK not initialized. Call initialize() first.');
        return;
      }

      const eventParams = {
        ...parameters,
        fb_currency: currency,
        fb_value: amount,
      };

      this.logEvent('fb_mobile_subscribe', eventParams);
      console.log(`[FacebookService] Subscription logged: ${amount} ${currency}`, parameters || {});
    } catch (error) {
      console.error('[FacebookService] Failed to log subscription:', error);
    }
  }

  /**
   * Set user ID for better event tracking
   * @param userId - User ID from your system
   */
  setUserId(userId: string): void {
    try {
      if (!this.initialized) {
        console.warn('[FacebookService] SDK not initialized. Call initialize() first.');
        return;
      }

      AppEventsLogger.setUserID(userId);
      console.log(`[FacebookService] User ID set: ${userId}`);
    } catch (error) {
      console.error('[FacebookService] Failed to set user ID:', error);
    }
  }

  /**
   * Clear user ID (e.g., on logout)
   */
  clearUserId(): void {
    try {
      AppEventsLogger.clearUserID();
      console.log('[FacebookService] User ID cleared');
    } catch (error) {
      console.error('[FacebookService] Failed to clear user ID:', error);
    }
  }

  /**
   * Set user data for better ad targeting
   * @param userData - User data object
   */
  setUserData(userData: {
    email?: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: "m" | "f";
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  }): void {
    try {
      if (!this.initialized) {
        console.warn('[FacebookService] SDK not initialized. Call initialize() first.');
        return;
      }

      AppEventsLogger.setUserData(userData);
      console.log('[FacebookService] User data set:', userData);
    } catch (error) {
      console.error('[FacebookService] Failed to set user data:', error);
    }
  }

  /**
   * Flush events immediately (useful before app closes)
   */
  flush(): void {
    try {
      AppEventsLogger.flush();
      console.log('[FacebookService] Events flushed');
    } catch (error) {
      console.error('[FacebookService] Failed to flush events:', error);
    }
  }
}

export const facebookService = new FacebookService();


