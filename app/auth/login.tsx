import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { useLocalization } from '@/hooks/useLocalization';
import { useAuth, User as AuthUser } from '@/hooks/useAuthStore';
import { userService } from '@/lib/userService';
import { User as SupabaseUser } from '@/lib/supabase';

export default function LoginScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(t('error'), 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      console.log('[Login] Attempting login for:', email);
      const result = await userService.loginUser(email, password);
      console.log('[Login] Login successful:', result);

      if (!result) {
        Alert.alert(t('error'), t('invalidCredentials'));
        return;
      }

      // Convert Supabase User to Auth User
      const authUser: AuthUser = {
        id: result.id,
        email: result.email,
        name: result.name,
        hasActiveSubscription: result.subscription_status === 'active'
      };

      await login(authUser);
      console.log('[Login] User logged in');

      if (!authUser.hasActiveSubscription) {
        console.log('[Login] User has inactive subscription, redirecting to subscription page');
        router.replace('/subscription-inactive');
        return;
      }

      console.log('[Login] User has active subscription, navigating to app');
      router.replace('/(tabs)');
    } catch (error: any) {
      console.error('[Login] Login error:', error);
      Alert.alert(t('error'), error.message || t('invalidCredentials'));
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
                  <Text style={styles.title}>{t('login')}</Text>
                  <Text style={styles.subtitle}>
                    {t('welcomeSubtitle')}
                  </Text>
                </View>

                <View style={styles.formContainer}>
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
                    style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
                    onPress={handleLogin}
                    disabled={isLoading}
                  >
                    <LinearGradient
                      colors={isLoading ? ['#999', '#666'] : ['#609C72', '#00450D']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.loginButtonGradient}
                    >
                      {isLoading ? (
                        <ActivityIndicator color="#FFFFFF" />
                      ) : (
                        <Text style={styles.loginButtonText}>{t('login')}</Text>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>

                  <View style={styles.signupContainer}>
                    <Text style={styles.signupText}>{t('dontHaveAccount')} </Text>
                    <TouchableOpacity onPress={() => router.replace('/questionnaire')}>
                      <Text style={styles.signupLink}>{t('signUpHere')}</Text>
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
  loginButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  signupText: {
    fontSize: 15,
    color: '#4A6B5A',
  },
  signupLink: {
    fontSize: 15,
    fontWeight: '700',
    color: '#609C72',
  },
});
