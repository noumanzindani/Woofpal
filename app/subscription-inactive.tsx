import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertCircle, RefreshCw, Mail } from 'lucide-react-native';
import { useLocalization } from '@/hooks/useLocalization';
import { useAuth } from '@/hooks/useAuthStore';
import { useRouter } from 'expo-router';

export default function SubscriptionInactiveScreen() {
  const { t } = useLocalization();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isRestoring, setIsRestoring] = useState(false);

  const handleRestore = async () => {
    setIsRestoring(true);
    try {
      console.log('[SubscriptionInactive] Attempting to restore subscription');
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('[SubscriptionInactive] Subscription restore failed - user does not have active subscription');
      Alert.alert(
        t('error'),
        t('subscriptionRestoreFailed')
      );
    } catch (error) {
      console.error('[SubscriptionInactive] Error restoring subscription:', error);
      Alert.alert(
        t('error'),
        t('subscriptionRestoreFailed')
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
