import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  email: string;
  name?: string;
  hasActiveSubscription: boolean;
}

const AUTH_STORAGE_KEY = '@auth_user';

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      console.log('[AuthStore] Loading user from storage');
      const stored = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsedUser = JSON.parse(stored);
        console.log('[AuthStore] User loaded:', parsedUser.email);
        setUser(parsedUser);
      } else {
        console.log('[AuthStore] No user found in storage');
      }
    } catch (error) {
      console.error('[AuthStore] Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(async (userData: User) => {
    try {
      console.log('[AuthStore] Logging in user:', userData.email);
      await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
      setUser(userData);
      
      // Identify user in Superwall for proper subscription tracking
      try {
        const { superwallService } = await import('@/lib/superwall');
        await superwallService.identify(userData.id);
        await superwallService.setUserAttributes({
          email: userData.email,
          name: userData.name,
          userId: userData.id,
        });
        console.log('[AuthStore] User identified in Superwall');
      } catch (error) {
        console.error('[AuthStore] Error identifying user in Superwall:', error);
      }
    } catch (error) {
      console.error('[AuthStore] Error saving user:', error);
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      console.log('[AuthStore] Logging out user');
      await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
      setUser(null);
      
      // Reset Superwall to allow new subscriptions on different accounts
      try {
        const { superwallService } = await import('@/lib/superwall');
        await superwallService.reset();
        console.log('[AuthStore] Superwall reset on logout');
        
        // Also clear any Superwall-related AsyncStorage keys
        await AsyncStorage.removeItem('@superwall_subscription_status');
        await AsyncStorage.removeItem('@superwall_user_id');
        await AsyncStorage.removeItem('@superwall_purchase_data');
        await AsyncStorage.removeItem('@superwall_receipt_data');
        console.log('[AuthStore] Cleared Superwall storage on logout');
      } catch (error) {
        console.error('[AuthStore] Error resetting Superwall:', error);
      }
    } catch (error) {
      console.error('[AuthStore] Error logging out:', error);
      throw error;
    }
  }, []);

  const updateSubscription = useCallback(async (hasActiveSubscription: boolean) => {
    if (user) {
      const updatedUser = { ...user, hasActiveSubscription };
      await login(updatedUser);
    }
  }, [user, login]);

  return useMemo(() => ({
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    updateSubscription,
  }), [user, isLoading, login, logout, updateSubscription]);
});
