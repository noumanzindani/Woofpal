import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalization } from '@/hooks/useLocalization';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LANGUAGE_SELECTED_KEY = 'language_selected';

export default function LanguageSelectionScreen() {
  const router = useRouter();
  const { changeLanguage } = useLocalization();

  const [isNavigating, setIsNavigating] = React.useState(false);

  const handleLanguageSelect = async (language: 'en' | 'hr') => {
    if (isNavigating) return;
    
    console.log('[LanguageSelection] Language selected:', language);
    setIsNavigating(true);
    
    try {
      await changeLanguage(language);
      await AsyncStorage.setItem(LANGUAGE_SELECTED_KEY, 'true');
      console.log('[LanguageSelection] Language saved, navigating to welcome');
      router.replace('/auth/welcome');
    } catch (error) {
      console.error('[LanguageSelection] Error saving language:', error);
      setIsNavigating(false);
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
              <Text style={styles.title}>Choose Your Language</Text>
              <Text style={styles.titleHr}>Odaberite Jezik</Text>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.languageButton}
                onPress={() => handleLanguageSelect('en')}
                activeOpacity={0.8}
                disabled={isNavigating}
              >
                <LinearGradient
                  colors={['#609C72', '#00450D']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.languageButtonGradient}
                >
                  <Text style={styles.languageButtonText}>English</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.languageButton}
                onPress={() => handleLanguageSelect('hr')}
                activeOpacity={0.8}
                disabled={isNavigating}
              >
                <LinearGradient
                  colors={['#609C72', '#00450D']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.languageButtonGradient}
                >
                  <Text style={styles.languageButtonText}>Hrvatski</Text>
                </LinearGradient>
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
    marginTop: 80,
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 20,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: -60,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#153A2A',
    textAlign: 'center',
    marginBottom: 8,
  },
  titleHr: {
    fontSize: 28,
    fontWeight: '700',
    color: '#153A2A',
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 20,
    paddingBottom: 20,
  },
  languageButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  languageButtonGradient: {
    paddingVertical: 20,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  languageButtonText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
