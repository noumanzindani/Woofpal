import { supabase, User, CreateUserData, UpdateUserData, EDGE_FUNCTION_URLS } from './supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_ID_KEY = 'user_id';
const SUBSCRIPTION_STATUS_KEY = 'subscription_status';

class UserService {
  private subscriptionPollingInterval: NodeJS.Timeout | null = null;
  private isPolling = false;

  /**
   * Create a new user account in Supabase using edge function
   */
  async createUser(userData: CreateUserData): Promise<User | null> {
    try {
      console.log('[UserService] Creating user:', userData.email);
      
      const response = await fetch(EDGE_FUNCTION_URLS.CREATE_USER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabase.supabaseKey}`
        },
        body: JSON.stringify({
          name: userData.name,
          email: userData.email,
          password: userData.password,
          subscription_status: userData.subscription_status || 'inactive',
          subscription_type: userData.subscription_type || null
        })
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('[UserService] Error creating user:', result.error);
        throw new Error(result.error || 'Failed to create user');
      }

      // Store user ID locally
      await AsyncStorage.setItem(USER_ID_KEY, result.user.id);
      await AsyncStorage.setItem(SUBSCRIPTION_STATUS_KEY, result.user.subscription_status);

      console.log('[UserService] User created successfully:', result.user.id);
      return result.user;
    } catch (error) {
      console.error('[UserService] Failed to create user:', error);
      return null;
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('[UserService] Error fetching user:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('[UserService] Failed to fetch user:', error);
      return null;
    }
  }

  /**
   * Login user using edge function
   */
  async loginUser(email: string, password: string): Promise<User | null> {
    try {
      console.log('[UserService] Logging in user:', email);
      
      const response = await fetch(EDGE_FUNCTION_URLS.LOGIN_USER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabase.supabaseKey}`
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('[UserService] Error logging in user:', result.error);
        throw new Error(result.error || 'Login failed');
      }

      // Store user ID locally
      await AsyncStorage.setItem(USER_ID_KEY, result.user.id);
      await AsyncStorage.setItem(SUBSCRIPTION_STATUS_KEY, result.user.subscription_status);

      console.log('[UserService] User logged in successfully:', result.user.id);
      return result.user;
    } catch (error) {
      console.error('[UserService] Failed to login user:', error);
      throw error;
    }
  }

  /**
   * Get current user from local storage
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      const userId = await AsyncStorage.getItem(USER_ID_KEY);
      if (!userId) {
        return null;
      }

      return await this.getUserById(userId);
    } catch (error) {
      console.error('[UserService] Failed to get current user:', error);
      return null;
    }
  }

  /**
   * Update user data
   */
  async updateUser(userId: string, updateData: UpdateUserData): Promise<User | null> {
    try {
      console.log('[UserService] Updating user:', userId, updateData);
      
      const { data, error } = await supabase
        .from('users')
        .update({
          ...updateData,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId)
        .select()
        .single();

      if (error) {
        console.error('[UserService] Error updating user:', error);
        throw error;
      }

      // Update local storage if subscription status changed
      if (updateData.subscription_status) {
        await AsyncStorage.setItem(SUBSCRIPTION_STATUS_KEY, updateData.subscription_status);
      }

      console.log('[UserService] User updated successfully');
      return data;
    } catch (error) {
      console.error('[UserService] Failed to update user:', error);
      return null;
    }
  }

  /**
   * Delete user account using edge function
   */
  async deleteUser(userId: string): Promise<boolean> {
    try {
      console.log('[UserService] Deleting user:', userId);
      console.log('[UserService] Using edge function URL:', EDGE_FUNCTION_URLS.DELETE_USER);
      
      const response = await fetch(EDGE_FUNCTION_URLS.DELETE_USER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabase.supabaseKey}`
        },
        body: JSON.stringify({
          user_id: userId
        })
      });

      console.log('[UserService] Delete response status:', response.status);
      const result = await response.json();
      console.log('[UserService] Delete response result:', result);

      if (!response.ok) {
        console.error('[UserService] Error deleting user:', result.error);
        throw new Error(result.error || 'Failed to delete user');
      }

      // Clear local storage
      await AsyncStorage.removeItem(USER_ID_KEY);
      await AsyncStorage.removeItem(SUBSCRIPTION_STATUS_KEY);

      // Stop subscription polling
      this.stopSubscriptionPolling();

      console.log('[UserService] User deleted successfully');
      return true;
    } catch (error) {
      console.error('[UserService] Failed to delete user:', error);
      return false;
    }
  }

  /**
   * Get subscription status for current user using edge function
   */
  async getSubscriptionStatus(): Promise<'active' | 'inactive' | null> {
    try {
      const userId = await AsyncStorage.getItem(USER_ID_KEY);
      console.log('[UserService] Getting subscription status for user ID:', userId);
      
      if (!userId) {
        console.log('[UserService] No user ID found in storage');
        return null;
      }

      console.log('[UserService] Calling edge function:', EDGE_FUNCTION_URLS.GET_SUBSCRIPTION_STATUS);
      const response = await fetch(EDGE_FUNCTION_URLS.GET_SUBSCRIPTION_STATUS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabase.supabaseKey}`
        },
        body: JSON.stringify({
          user_id: userId
        })
      });

      console.log('[UserService] Subscription status response status:', response.status);
      const result = await response.json();
      console.log('[UserService] Subscription status response result:', result);

      if (!response.ok) {
        console.error('[UserService] Error getting subscription status:', result.error);
        return null;
      }

      // Update local storage
      await AsyncStorage.setItem(SUBSCRIPTION_STATUS_KEY, result.user.subscription_status);
      console.log('[UserService] Subscription status from database:', result.user.subscription_status);

      return result.user.subscription_status;
    } catch (error) {
      console.error('[UserService] Failed to get subscription status:', error);
      return null;
    }
  }

  /**
   * Update subscription status using edge function
   */
  async updateSubscriptionStatus(
    userId: string, 
    status: 'active' | 'inactive', 
    subscriptionType?: string
  ): Promise<boolean> {
    try {
      console.log('[UserService] Updating subscription status:', userId, status, subscriptionType);
      
      const response = await fetch(EDGE_FUNCTION_URLS.UPDATE_SUBSCRIPTION, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabase.supabaseKey}`
        },
        body: JSON.stringify({
          user_id: userId,
          subscription_status: status,
          subscription_type: subscriptionType
        })
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('[UserService] Error updating subscription status:', result.error);
        return false;
      }

      return result.success;
    } catch (error) {
      console.error('[UserService] Failed to update subscription status:', error);
      return false;
    }
  }

  /**
   * Start polling subscription status every minute
   */
  startSubscriptionPolling(onStatusChange: (status: 'active' | 'inactive') => void) {
    if (this.isPolling) {
      console.log('[UserService] Subscription polling already active');
      return;
    }

    console.log('[UserService] Starting subscription status polling...');
    this.isPolling = true;

    // Poll immediately
    console.log('[UserService] Running initial subscription check...');
    this.pollSubscriptionStatus(onStatusChange);

    // Then poll every minute
    console.log('[UserService] Setting up 1-minute interval polling...');
    this.subscriptionPollingInterval = setInterval(async () => {
      console.log('[UserService] Running scheduled subscription check...');
      await this.pollSubscriptionStatus(onStatusChange);
    }, 60000); // 60 seconds
    
    console.log('[UserService] Subscription polling started successfully');
  }

  /**
   * Stop subscription status polling
   */
  stopSubscriptionPolling() {
    if (this.subscriptionPollingInterval) {
      clearInterval(this.subscriptionPollingInterval);
      this.subscriptionPollingInterval = null;
    }
    this.isPolling = false;
    console.log('[UserService] Subscription polling stopped');
  }

  /**
   * Poll subscription status and notify if changed
   */
  private async pollSubscriptionStatus(onStatusChange: (status: 'active' | 'inactive') => void) {
    try {
      console.log('[UserService] Polling subscription status...');
      const currentStatus = await this.getSubscriptionStatus();
      console.log('[UserService] Current subscription status from database:', currentStatus);
      
      if (currentStatus) {
        const storedStatus = await AsyncStorage.getItem(SUBSCRIPTION_STATUS_KEY);
        console.log('[UserService] Stored subscription status:', storedStatus);
        
        if (storedStatus !== currentStatus) {
          console.log('[UserService] Subscription status changed:', storedStatus, '->', currentStatus);
          await AsyncStorage.setItem(SUBSCRIPTION_STATUS_KEY, currentStatus);
          onStatusChange(currentStatus);
        } else {
          console.log('[UserService] Subscription status unchanged:', currentStatus);
          // Even if status is unchanged, we should still notify if it's inactive
          // This handles the case where user is on main app but subscription is inactive
          if (currentStatus === 'inactive') {
            console.log('[UserService] Subscription is inactive, notifying status change');
            onStatusChange(currentStatus);
          }
        }
      } else {
        console.log('[UserService] No subscription status returned from database');
      }
    } catch (error) {
      console.error('[UserService] Error polling subscription status:', error);
    }
  }

  /**
   * Check if user has active subscription
   */
  async hasActiveSubscription(): Promise<boolean> {
    const status = await this.getSubscriptionStatus();
    return status === 'active';
  }

  /**
   * Sign out user (clear local data but keep account in database)
   */
  async signOut(): Promise<void> {
    try {
      await AsyncStorage.removeItem(USER_ID_KEY);
      await AsyncStorage.removeItem(SUBSCRIPTION_STATUS_KEY);
      this.stopSubscriptionPolling();
      console.log('[UserService] User signed out');
    } catch (error) {
      console.error('[UserService] Error signing out:', error);
    }
  }
}

export const userService = new UserService();
