import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { useLocalization } from '@/hooks/useLocalization';
import { useAuth } from '@/hooks/useAuthStore';
import { superwallService } from '@/lib/superwall';
import { userService } from '@/lib/userService';
import { ensureSuperwallIdentity } from '@/lib/superwallIdentity';
import { showPaywall, forceSubscriptionReset } from '@/lib/paywallHelper';
import { facebookService } from '@/lib/facebookService';

export default function SignupScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password) {
      Alert.alert(t('error'), 'Please fill in all required fields');
      return;
    }

    if (password.length < 4) {
      Alert.alert(t('error'), 'Password must be at least 4 characters');
      return;
    }

    setIsLoading(true);
    try {
      console.log('[Signup] Attempting signup for:', email);
      
      // Create user in Supabase first
      const supabaseUser = await userService.createUser({
        name: name || email.split('@')[0], // Use email prefix if no name provided
        email,
        password,
        subscription_status: 'inactive' // Default to inactive
      });

      if (!supabaseUser) {
        throw new Error('Failed to create user in database');
      }

      console.log('[Signup] User created in Supabase:', supabaseUser.id);

      // Use Supabase user data directly (no tRPC needed)
      const result = {
        id: supabaseUser.id,
        name: supabaseUser.name,
        email: supabaseUser.email,
        hasActiveSubscription: supabaseUser.subscription_status === 'active'
      };
      console.log('[Signup] Signup successful:', result);

      await login(result);
      console.log('[Signup] User logged in');
      
      // Track signup event in Facebook
      facebookService.logEvent('fb_mobile_complete_registration', {
        content_name: 'User Signup',
        content_category: 'Account',
      });
      
      if (result.hasActiveSubscription) {
        console.log('[Signup] Active subscription, navigating to app');
        router.replace('/(tabs)');
      } else {
        console.log('[Signup] Inactive subscription, presenting paywall');
        
        // CRITICAL: Ensure Superwall identity is properly set for this user
        await ensureSuperwallIdentity(result.id);
        
        // Force subscription reset to ensure paywall shows
        await forceSubscriptionReset();
        
        // Set user attributes for Superwall
        await superwallService.setUserAttributes({
          email: result.email,
          name: result.name,
          userId: result.id,
        });
        
        // Identify user in Superwall
        await superwallService.identify(result.id);
        
        // Present paywall using the new helper
        const paywallResult = await showPaywall('campaign_trigger');
        
        if (paywallResult) {
          // User subscribed, update Supabase subscription status
          await userService.updateSubscriptionStatus(supabaseUser.id, 'active');
          console.log('[Signup] User subscribed, navigating to app');
          
          // Track subscription purchase event in Facebook
          facebookService.logSubscription(9.99, 'USD', {
            content_name: 'WoofPal Subscription',
            content_category: 'Subscription',
            subscription_period: 'monthly',
          });
          
          router.replace('/(tabs)');
        } else {
          // User closed paywall, navigate to locked page
          console.log('[Signup] User closed paywall, navigating to locked page');
          router.replace('/subscription-inactive');
        }
      }
    } catch (error: any) {
      console.error('[Signup] Signup error:', error);
      
      // Handle specific error cases
      if (error.message && error.message.includes('already exists')) {
        Alert.alert(
          t('accountExists'),
          t('accountExistsMessage'),
          [
            { text: t('cancel'), style: 'cancel' },
            { 
              text: t('goToLogin'), 
              onPress: () => router.replace('/auth/login') 
            }
          ]
        );
      } else {
        Alert.alert(t('error'), error.message || t('signupError'));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#fff4d6', '#e8d4a8']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
          >
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
            >
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
              >
                <ArrowLeft color="#153A2A" size={24} />
              </TouchableOpacity>

              <View style={styles.content}>
                <View style={styles.headerContainer}>
                  <Text style={styles.title}>{t('signup')}</Text>
                  <Text style={styles.subtitle}>
                    {t('welcomeSubtitle')}
                  </Text>
                </View>

                <View style={styles.formContainer}>
                  <View style={styles.inputContainer}>
                    <Text style={styles.label}>{t('nameOptional')}</Text>
                    <TextInput
                      style={styles.input}
                      placeholder={t('enterName')}
                      placeholderTextColor="#999"
                      value={name}
                      onChangeText={setName}
                      autoCapitalize="words"
                      autoCorrect={false}
                      editable={!isLoading}
                    />
                  </View>

                  <View style={styles.inputContainer}>
                    <Text style={styles.label}>{t('email')}</Text>
                    <TextInput
                      style={styles.input}
                      placeholder={t('enterEmail')}
                      placeholderTextColor="#999"
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      editable={!isLoading}
                    />
                  </View>

                  <View style={styles.inputContainer}>
                    <Text style={styles.label}>{t('password')}</Text>
                    <TextInput
                      style={styles.input}
                      placeholder={t('enterPassword')}
                      placeholderTextColor="#999"
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry
                      autoCapitalize="none"
                      autoCorrect={false}
                      editable={!isLoading}
                    />
                  </View>

                  <TouchableOpacity
                    style={[styles.signupButton, isLoading && styles.signupButtonDisabled]}
                    onPress={handleSignup}
                    disabled={isLoading}
                  >
                    <LinearGradient
                      colors={isLoading ? ['#999', '#666'] : ['#609C72', '#00450D']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.signupButtonGradient}
                    >
                      {isLoading ? (
                        <ActivityIndicator color="#FFFFFF" />
                      ) : (
                        <Text style={styles.signupButtonText}>{t('signup')}</Text>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>

                  <View style={styles.loginContainer}>
                    <Text style={styles.loginText}>{t('alreadyHaveAccount')} </Text>
                    <TouchableOpacity onPress={() => router.replace('/auth/login')}>
                      <Text style={styles.loginLink}>{t('loginHere')}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  backButton: {
    marginTop: 16,
    marginLeft: 24,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  headerContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#153A2A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#4A6B5A',
  },
  formContainer: {
    gap: 24,
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#153A2A',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#153A2A',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  signupButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  signupButtonDisabled: {
    opacity: 0.7,
  },
  signupButtonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  signupButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  loginText: {
    fontSize: 15,
    color: '#4A6B5A',
  },
  loginLink: {
    fontSize: 15,
    fontWeight: '700',
    color: '#609C72',
  },
});
