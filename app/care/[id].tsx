import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Linking,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalization } from '@/hooks/useLocalization';
import { CARE_CONTENT, CareContent } from '@/constants/careContent';
import { LinearGradient } from 'expo-linear-gradient';

export default function CareDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, language } = useLocalization();
  const insets = useSafeAreaInsets();

  const [currentScreenIndex, setCurrentScreenIndex] = useState<number>(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const getCareId = (id: string): string => {
    switch (id) {
      case 'nail':
      case 'nail-trim':
        return 'care-nail';
      case 'teeth':
      case 'teeth-cleaning':
        return 'care-teeth';
      case 'ears':
      case 'ear-care':
        return 'care-ears';
      case 'mental':
      case 'mental-health':
        return 'care-mental';
      default:
        return `care-${id}`;
    }
  };
  
  const careId = getCareId(id);
  const careContent: CareContent | undefined = CARE_CONTENT[careId];

  const totalScreens = careContent?.screens.length ?? 0;

  const handleNext = useCallback(() => {
    if (currentScreenIndex < totalScreens - 1) {
      setCurrentScreenIndex((s) => s + 1);
      fadeAnim.setValue(0);
      slideAnim.setValue(30);
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    }
  }, [currentScreenIndex, totalScreens, fadeAnim, slideAnim]);

  const handlePrevious = useCallback(() => {
    if (currentScreenIndex > 0) {
      setCurrentScreenIndex((s) => s - 1);
      fadeAnim.setValue(0);
      slideAnim.setValue(30);
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    }
  }, [currentScreenIndex, fadeAnim, slideAnim]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentScreenIndex, fadeAnim, slideAnim]);

  if (!careContent) {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#008531', '#005F23', '#003814']} style={styles.gradient}>
          <View style={[styles.errorContainer, { paddingTop: insets.top }]}>        
            <Text style={styles.errorText}>Care content not found</Text>
            <TouchableOpacity style={styles.errorBack} onPress={() => router.back()} testID="back-button">
              <Text style={styles.errorBackText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    );
  }

  const currentScreen = careContent.screens[currentScreenIndex];

  const getCurrentScreenTitle = () => (language === 'hr' ? currentScreen.titleHr : currentScreen.title);
  const getCurrentScreenContent = () => (language === 'hr' ? currentScreen.contentHr : currentScreen.content);

  const renderContentWithLinks = (content: string) => {
    if (!content || typeof content !== 'string') {
      return <Text style={styles.screenContent}></Text>;
    }
    
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = content.split(urlRegex);
    
    return (
      <Text style={styles.screenContent}>
        {parts.map((part, index) => {
          if (!part) return null;
          
          const trimmedPart = part.trim();
          if (!trimmedPart) return null;
          
          if (urlRegex.test(trimmedPart)) {
            const linkKey = `link-${trimmedPart.substring(0, 20)}-${index}`;
            return (
              <Text
                key={linkKey}
                style={styles.linkText}
                onPress={() => {
                  if (trimmedPart.length > 0 && trimmedPart.length < 500) {
                    Linking.openURL(trimmedPart);
                  }
                }}
              >
                {trimmedPart}
              </Text>
            );
          }
          
          const textKey = `text-${index}-${trimmedPart.substring(0, 10)}`;
          return <Text key={textKey}>{part}</Text>;
        })}
      </Text>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#008531', '#005F23', '#003814']} style={styles.gradient}>
        <View style={[styles.safeAreaTop, { height: insets.top }]} />
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.header}>
            <TouchableOpacity style={styles.headerButton} onPress={() => router.back()} testID="back-button">
              <ArrowLeft color="#FFFFFF" size={24} />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <Sparkles color="#FFFFFF" size={24} />
            </View>
            <View style={styles.headerSpacer} />
          </View>

          <Animated.View
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.titleSection}>
              <Text style={styles.mainTitle}>{getCurrentScreenTitle()}</Text>
              <Text style={styles.progressText}>{currentScreenIndex + 1} of {totalScreens}</Text>
            </View>

            <View style={styles.textContainer}>
              {renderContentWithLinks(getCurrentScreenContent())}
            </View>

            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={[styles.actionButtonSecondary, currentScreenIndex === 0 && styles.actionButtonDisabled]}
                onPress={handlePrevious}
                disabled={currentScreenIndex === 0}
                testID="previous-button"
              >
                <ChevronLeft color="#FFFFFF" size={20} />
                <Text style={styles.actionButtonText}>{t('previous')}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButtonPrimary, currentScreenIndex === totalScreens - 1 && styles.actionButtonDisabled]}
                onPress={handleNext}
                disabled={currentScreenIndex === totalScreens - 1}
                testID="next-button"
              >
                <Text style={styles.actionButtonText}>{t('next')}</Text>
                <ChevronRight color="#FFFFFF" size={20} />
              </TouchableOpacity>
            </View>
          </Animated.View>

          <View style={[styles.bottomSpacer, { paddingBottom: insets.bottom }]} />
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  safeAreaTop: { backgroundColor: 'transparent' },
  scrollView: { flex: 1 },
  scrollContent: { flexGrow: 1, minHeight: '100%', paddingHorizontal: 24 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  headerButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  headerCenter: { alignItems: 'center', justifyContent: 'center' },
  headerSpacer: { width: 44 },
  content: { flex: 1, minHeight: 600 },
  titleSection: { alignItems: 'center', marginBottom: 28 },
  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 36,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderRadius: 12,
  },
  screenContent: {
    fontSize: 18,
    lineHeight: 28,
    color: 'rgba(255, 255, 255, 0.95)',
    textAlign: 'left',
    letterSpacing: 0.3,
    paddingHorizontal: 8,
  },
  linkText: {
    fontSize: 18,
    lineHeight: 28,
    color: '#60A5FA',
    textDecorationLine: 'underline',
    letterSpacing: 0.3,
  },
  actionsRow: { flexDirection: 'row', gap: 12, marginTop: 30 },
  actionButtonPrimary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
    borderRadius: 50,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    gap: 8,
  },
  actionButtonSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000000',
    borderRadius: 50,
    paddingVertical: 16,
    gap: 8,
  },
  actionButtonDisabled: { opacity: 0.5 },
  actionButtonText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  errorText: { fontSize: 18, color: '#FFFFFF', textAlign: 'center', marginBottom: 16 },
  errorBack: { backgroundColor: '#16A34A', borderRadius: 50, paddingHorizontal: 24, paddingVertical: 12 },
  errorBackText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  bottomSpacer: { height: 40 },
});