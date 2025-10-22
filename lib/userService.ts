import { supabase, User, CreateUserData, UpdateUserData } from './supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_ID_KEY = 'user_id';
const SUBSCRIPTION_STATUS_KEY = 'subscription_status';

class UserService {
  private subscriptionPollingInterval: NodeJS.Timeout | null = null;
  private isPolling = false;

  /**
   * Create a new user account in Supabase
   */
  async createUser(userData: CreateUserData): Promise<User | null> {
    try {
      console.log('[UserService] Creating user:', userData.email);
      
      const { data, error } = await supabase
        .from('users')
        .insert([{
          name: userData.name,
          email: userData.email,
          password: userData.password,
          subscription_status: userData.subscription_status || 'inactive',
          subscription_type: userData.subscription_type || null
        }])
        .select()
        .single();

      if (error) {
        console.error('[UserService] Error creating user:', error);
        throw error;
      }

      // Store user ID locally
      await AsyncStorage.setItem(USER_ID_KEY, data.id);
      await AsyncStorage.setItem(SUBSCRIPTION_STATUS_KEY, data.subscription_status);

      console.log('[UserService] User created successfully:', data.id);
      return data;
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
   * Delete user account
   */
  async deleteUser(userId: string): Promise<boolean> {
    try {
      console.log('[UserService] Deleting user:', userId);
      
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', userId);

      if (error) {
        console.error('[UserService] Error deleting user:', error);
        throw error;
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
   * Get subscription status for current user
   */
  async getSubscriptionStatus(): Promise<'active' | 'inactive' | null> {
    try {
      const userId = await AsyncStorage.getItem(USER_ID_KEY);
      if (!userId) {
        return null;
      }

      const user = await this.getUserById(userId);
      if (!user) {
        return null;
      }

      // Update local storage
      await AsyncStorage.setItem(SUBSCRIPTION_STATUS_KEY, user.subscription_status);

      return user.subscription_status;
    } catch (error) {
      console.error('[UserService] Failed to get subscription status:', error);
      return null;
    }
  }

  /**
   * Update subscription status
   */
  async updateSubscriptionStatus(
    userId: string, 
    status: 'active' | 'inactive', 
    subscriptionType?: string
  ): Promise<boolean> {
    try {
      console.log('[UserService] Updating subscription status:', userId, status, subscriptionType);
      
      const updateData: UpdateUserData = {
        subscription_status: status,
        subscription_type: subscriptionType
      };

      const result = await this.updateUser(userId, updateData);
      return result !== null;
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
    this.pollSubscriptionStatus(onStatusChange);

    // Then poll every minute
    this.subscriptionPollingInterval = setInterval(async () => {
      await this.pollSubscriptionStatus(onStatusChange);
    }, 60000); // 60 seconds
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
      const currentStatus = await this.getSubscriptionStatus();
      if (currentStatus) {
        const storedStatus = await AsyncStorage.getItem(SUBSCRIPTION_STATUS_KEY);
        
        if (storedStatus !== currentStatus) {
          console.log('[UserService] Subscription status changed:', storedStatus, '->', currentStatus);
          await AsyncStorage.setItem(SUBSCRIPTION_STATUS_KEY, currentStatus);
          onStatusChange(currentStatus);
        }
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
