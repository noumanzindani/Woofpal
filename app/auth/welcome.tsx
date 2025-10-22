import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalization } from '@/hooks/useLocalization';
import { useAuth } from '@/hooks/useAuthStore';
import { userService } from '@/lib/userService';

export default function WelcomeScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const { isAuthenticated, user, login } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user?.hasActiveSubscription) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, user]);

  const handleTesterLogin = async () => {
    try {
      console.log('[Welcome] Logging in as tester account...');
      const testerUser = await userService.loginAsTester();
      
      if (testerUser) {
        // Create a mock user object for the auth system
        const mockUser = {
          id: testerUser.id,
          email: testerUser.email,
          name: testerUser.name,
          hasActiveSubscription: true
        };
        
        await login(mockUser);
        console.log('[Welcome] Tester login successful, navigating to app');
        router.replace('/(tabs)');
      } else {
        console.error('[Welcome] Tester login failed');
      }
    } catch (error) {
      console.error('[Welcome] Tester login error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#fff4d6', '#e8d4a8']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            <View style={styles.logoContainer}>
              <Image
                source={require('@/assets/images/icon.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.title}>{t('welcomeTitle')}</Text>
              <Text style={styles.subtitle}>{t('welcomeSubtitle')}</Text>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => router.push('/questionnaire')}
              >
                <LinearGradient
                  colors={['#609C72', '#00450D']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryButtonGradient}
                >
                  <Text style={styles.primaryButtonText}>
                    {t('createNewAccount')}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* TEST BUTTON - Skip Questionnaire */}
              <TouchableOpacity
                style={styles.testButton}
                onPress={() => router.push('/auth/signup')}
              >
                <Text style={styles.testButtonText}>
                  🧪 Skip Questionnaire (Test)
                </Text>
              </TouchableOpacity>

              {/* TESTER LOGIN BUTTON */}
              <TouchableOpacity
                style={styles.testerButton}
                onPress={handleTesterLogin}
              >
                <Text style={styles.testerButtonText}>
                  🔑 Login as Tester (Active Subscription)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => router.push('/auth/login')}
              >
                <Text style={styles.secondaryButtonText}>
                  {t('iAmAlreadyUser')}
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
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 20,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: -40,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#153A2A',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '400',
    color: '#4A6B5A',
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 16,
  },
  primaryButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryButton: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#609C72',
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#153A2A',
  },
  testButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B35',
    borderWidth: 2,
    borderColor: '#FF6B35',
    alignItems: 'center',
    marginVertical: 8,
  },
  testButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  testerButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#4CAF50',
    alignItems: 'center',
    marginVertical: 8,
  },
  testerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
