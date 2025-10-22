import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Lock, LogOut, RotateCcw, CreditCard } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useLocalization } from '@/hooks/useLocalization';
import { useAuth } from '@/hooks/useAuthStore';
import { superwallService } from '@/lib/superwall';
import { userService } from '@/lib/userService';

export default function SubscriptionLockedScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const { logout } = useAuth();

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              router.replace('/auth/welcome');
            } catch (error) {
              console.error('Sign out error:', error);
              Alert.alert('Error', 'Failed to sign out. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleRestorePurchases = async () => {
    try {
      console.log('[SubscriptionLocked] Checking subscription status...');
      
      // First check Supabase subscription status
      const subscriptionStatus = await userService.getSubscriptionStatus();
      console.log('[SubscriptionLocked] Current subscription status:', subscriptionStatus);
      
      if (subscriptionStatus === 'active') {
        Alert.alert(
          'Success',
          'Your subscription is active! Welcome back!',
          [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
        );
        return;
      }
      
      // If not active, try to restore purchases through Superwall
      const success = await superwallService.restorePurchases();
      if (success) {
        // Check subscription status again after restore
        const newStatus = await userService.getSubscriptionStatus();
        if (newStatus === 'active') {
          Alert.alert(
            'Success',
            'Your purchases have been restored successfully!',
            [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
          );
        } else {
          Alert.alert(
            'No Active Subscription',
            'No active subscription found. Please subscribe to continue.',
            [{ text: 'OK' }]
          );
        }
      } else {
        Alert.alert(
          'No Purchases Found',
          'No previous purchases were found to restore.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Restore purchases error:', error);
      Alert.alert('Error', 'Failed to restore purchases. Please try again.');
    }
  };

  const handleViewPlans = async () => {
    try {
      console.log('[SubscriptionLocked] View Plans button pressed');
      const success = await superwallService.presentPaywall();
      console.log('[SubscriptionLocked] Paywall result:', success);
      if (success) {
        // User subscribed, update Supabase subscription status
        const currentUser = await userService.getCurrentUser();
        if (currentUser) {
          await userService.updateSubscriptionStatus(currentUser.id, 'active');
        }
        // Redirect to main app
        router.replace('/(tabs)');
      }
      // If user closes paywall, they stay on this locked page
    } catch (error) {
      console.error('Present paywall error:', error);
      Alert.alert('Error', 'Failed to load subscription plans. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#609C72', '#00450D']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          {/* Lock Icon */}
          <View style={styles.iconContainer}>
            <Lock size={80} color="#FFFFFF" />
          </View>

          {/* Title */}
          <Text style={styles.title}>Premium Required</Text>
          
          {/* Description */}
          <Text style={styles.description}>
            Unlock the full potential of WoofPal with a premium subscription. 
            Get access to all training programs, personalized care plans, and exclusive features.
          </Text>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={handleViewPlans}
            >
              <CreditCard size={24} color="#00450D" />
              <Text style={styles.primaryButtonText}>View Plans</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={handleRestorePurchases}
            >
              <RotateCcw size={24} color="#FFFFFF" />
              <Text style={styles.secondaryButtonText}>Restore Purchases</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.tertiaryButton]}
              onPress={handleSignOut}
            >
              <LogOut size={24} color="#FFFFFF" />
              <Text style={styles.tertiaryButtonText}>Sign Out</Text>
            </TouchableOpacity>

            {/* TEST BUTTON */}
            <TouchableOpacity
              style={[styles.button, { backgroundColor: '#FF6B6B', marginTop: 16 }]}
              onPress={async () => {
                console.log('[TEST] Test paywall button pressed');
                try {
                  const result = await superwallService.presentPaywall();
                  console.log('[TEST] Test paywall result:', result);
                } catch (error) {
                  console.error('[TEST] Test paywall error:', error);
                }
              }}
            >
              <Text style={styles.primaryButtonText}>🧪 TEST PAYWALL</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  iconContainer: {
    marginBottom: 32,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 48,
    opacity: 0.9,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#00450D',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  tertiaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  tertiaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});
