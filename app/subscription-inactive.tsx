import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertCircle, RefreshCw, Mail } from 'lucide-react-native';
import { useLocalization } from '@/hooks/useLocalization';
import { useAuth } from '@/hooks/useAuthStore';
import { useRouter } from 'expo-router';
import { superwallService } from '@/lib/superwall';
import { userService } from '@/lib/userService';
import { ensureSuperwallIdentity } from '@/lib/superwallIdentity';
import { showPaywall, forceSubscriptionReset } from '@/lib/paywallHelper';
import { facebookService } from '@/lib/facebookService';

export default function SubscriptionInactiveScreen() {
  const { t } = useLocalization();
  const { user, logout, updateSubscription } = useAuth();
  const router = useRouter();
  const [isRestoring, setIsRestoring] = useState(false);

  const handleRestore = async () => {
    setIsRestoring(true);
    try {
      console.log('[SubscriptionInactive] Attempting to restore subscription');
      
      // First check current subscription status in Supabase
      if (user) {
        const currentStatus = await userService.getSubscriptionStatus();
        console.log('[SubscriptionInactive] Current subscription status:', currentStatus);
        
        if (currentStatus === 'active') {
          console.log('[SubscriptionInactive] Subscription already active in database');
          
          // Update local auth store to reflect active subscription
          await updateSubscription(true);
          console.log('[SubscriptionInactive] Updated local subscription status');
          
          Alert.alert(
            'Success',
            'Your subscription is already active!',
            [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
          );
          return;
        }
      }
      
      // Ensure proper identity management before restore
      if (user) {
        await ensureSuperwallIdentity(user.id);
        await forceSubscriptionReset();
      }
      
      // Try to restore purchases through Superwall
      const success = await superwallService.restorePurchases();
      
      if (success) {
        console.log('[SubscriptionInactive] Superwall restore successful');
        
        // Update subscription status in Supabase
        if (user) {
          await userService.updateSubscriptionStatus(user.id, 'active');
          console.log('[SubscriptionInactive] Updated subscription status in Supabase');
          
          // Update local auth store immediately
          await updateSubscription(true);
          console.log('[SubscriptionInactive] Updated local subscription status');
        }
        
        // Track restore purchase event in Facebook
        facebookService.logEvent('fb_mobile_restore_purchase', {
          content_name: 'Subscription Restore',
          content_category: 'Subscription',
        });
        
        Alert.alert(
          'Success',
          'Your subscription has been restored successfully!',
          [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
        );
      } else {
        console.log('[SubscriptionInactive] No purchases found to restore');
        Alert.alert(
          'No Purchases Found',
          'No previous purchases were found to restore. If you believe this is an error, please contact support.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('[SubscriptionInactive] Error restoring subscription:', error);
      Alert.alert(
        'Error',
        'Failed to restore purchases. Please try again or contact support if the problem persists.'
      );
    } finally {
      setIsRestoring(false);
    }
  };

  const handleContactSupport = () => {
    Alert.alert(
      t('contactSupport'),
      t('contactSupportMessage')
    );
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.replace('/auth/welcome');
    } catch (error) {
      console.error('[SubscriptionInactive] Error logging out:', error);
    }
  };

  const handleViewPlans = async () => {
    try {
      console.log('[SubscriptionInactive] Presenting paywall');
      
      // Check if Superwall SDK is available before attempting any operations
      const { getSafeSuperwallShared } = await import('@/lib/superwallSafe');
      const swShared = getSafeSuperwallShared();
      
      if (user && swShared) {
        // CRITICAL: Ensure proper identity management (only if SDK is available)
        await ensureSuperwallIdentity(user.id);
        await forceSubscriptionReset();
        
        // Set user attributes for Superwall
        await superwallService.setUserAttributes({
          email: user.email,
          name: user.name,
          userId: user.id,
        });
        
        // Identify user in Superwall
        await superwallService.identify(user.id);
      } else if (user && !swShared) {
        console.warn('[SubscriptionInactive] Superwall SDK not available, skipping identity setup');
      }
      
      // Track view plans event in Facebook
      facebookService.logEvent('fb_mobile_content_view', {
        content_name: 'Subscription Plans',
        content_category: 'Paywall',
      });
      
      // Present paywall using the new helper
      const paywallShown = await showPaywall('campaign_trigger');
      
      if (!paywallShown) {
        // Paywall didn't show (SDK not available, timeout, or error)
        console.log('[SubscriptionInactive] Paywall did not show - SDK may not be available or timed out');
        Alert.alert(
          'Error',
          'Unable to load subscription plans. The Superwall SDK may not be properly initialized. Please try again or contact support.'
        );
        return;
      }
      
      // Paywall was shown successfully
      // Note: register() doesn't return purchase status, so we need to check subscription status
      // Wait a moment for any potential purchase to process, then check status
      console.log('[SubscriptionInactive] Paywall was shown, will check subscription status after delay...');
      
      // Wait a few seconds for paywall interaction and purchase processing to complete
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Check current subscription status after paywall
      if (user) {
        const currentStatus = await userService.getSubscriptionStatus();
        console.log('[SubscriptionInactive] Subscription status after paywall:', currentStatus);
        
        if (currentStatus === 'active') {
          // User purchased subscription, update local state and navigate
          console.log('[SubscriptionInactive] User subscribed, updating local state and database');
          
          // Update local auth store
          await updateSubscription(true);
          console.log('[SubscriptionInactive] Updated local subscription status');
          
          // Track subscription purchase event in Facebook
          facebookService.logSubscription(9.99, 'USD', {
            content_name: 'WoofPal Subscription',
            content_category: 'Subscription',
            subscription_period: 'monthly',
          });
          
          console.log('[SubscriptionInactive] Navigating to app');
          router.replace('/(tabs)');
        } else {
          // User didn't purchase or closed paywall, stay on this page
          console.log('[SubscriptionInactive] User did not subscribe, staying on subscription page');
        }
      }
    } catch (error) {
      console.error('[SubscriptionInactive] Error presenting paywall:', error);
      Alert.alert('Error', 'Failed to load subscription plans. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#fff4d6', '#e8d4a8']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
          <View style={styles.content}>
            <View style={styles.iconContainer}>
              <View style={styles.iconCircle}>
                <AlertCircle color="#FF6B6B" size={64} strokeWidth={2} />
              </View>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.title}>{t('subscriptionInactive')}</Text>
              <Text style={styles.message}>
                {t('subscriptionInactiveMessage')}
              </Text>
              
              {user && (
                <View style={styles.userInfo}>
                  <Text style={styles.userEmail}>{user.email}</Text>
                </View>
              )}
            </View>

            <View style={styles.buttonsContainer}>
              <TouchableOpacity
                style={styles.viewPlansButton}
                onPress={handleViewPlans}
              >
                <LinearGradient
                  colors={['#609C72', '#00450D']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.viewPlansButtonGradient}
                >
                  <Text style={styles.viewPlansButtonText}>
                    View Subscription Plans
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.restoreButton, isRestoring && styles.restoreButtonDisabled]}
                onPress={handleRestore}
                disabled={isRestoring}
              >
                <LinearGradient
                  colors={isRestoring ? ['#999', '#666'] : ['#609C72', '#00450D']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.restoreButtonGradient}
                >
                  {isRestoring ? (
                    <>
                      <ActivityIndicator color="#FFFFFF" style={styles.buttonIcon} />
                      <Text style={styles.restoreButtonText}>
                        {t('restoringSubscription')}
                      </Text>
                    </>
                  ) : (
                    <>
                      <RefreshCw color="#FFFFFF" size={20} style={styles.buttonIcon} />
                      <Text style={styles.restoreButtonText}>
                        {t('restoreSubscription')}
                      </Text>
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.supportButton}
                onPress={handleContactSupport}
              >
                <Mail color="#609C72" size={20} style={styles.buttonIcon} />
                <Text style={styles.supportButtonText}>
                  {t('contactSupport')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
              >
                <Text style={styles.logoutButtonText}>
                  {t('logout')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#153A2A',
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    fontWeight: '400',
    color: '#4A6B5A',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  userInfo: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 12,
  },
  userEmail: {
    fontSize: 14,
    fontWeight: '600',
    color: '#153A2A',
  },
  buttonsContainer: {
    width: '100%',
    gap: 16,
  },
  viewPlansButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  viewPlansButtonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewPlansButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  restoreButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  restoreButtonDisabled: {
    opacity: 0.7,
  },
  restoreButtonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    minHeight: 56,
  },
  restoreButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  supportButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: '#609C72',
    minHeight: 56,
  },
  supportButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#609C72',
  },
  buttonIcon: {
    marginRight: 8,
  },
  logoutButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A6B5A',
    textDecorationLine: 'underline',
  },
});
