import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Sparkles, Gamepad2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { GAMES_CONTENT, GameScreen } from '@/constants/gamesContent';
import { useLocalization } from '@/hooks/useLocalization';
import { useKnowledgeStore } from '@/hooks/useKnowledgeStore';

export default function GamePage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { language, t } = useLocalization();
  
  const [currentScreenIndex, setCurrentScreenIndex] = useState<number>(0);
  const { markItemCompleted } = useKnowledgeStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const gameContent = GAMES_CONTENT[id || ''];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentScreenIndex, slideAnim]);

  const handleComplete = useCallback(async () => {
    if (id) {
      await markItemCompleted('games', id);
    }
    Alert.alert(
      t('gameCompleteTitle'),
      t('gameCompleteBody'),
      [
        {
          text: t('backToGames'),
          onPress: () => router.back(),
        },
      ]
    );
  }, []);

  const handleNext = useCallback(() => {
    if (!gameContent) return;

    if (currentScreenIndex < gameContent.screens.length - 1) {
      Animated.timing(slideAnim, {
        toValue: -50,
        duration: 150,
        useNativeDriver: true,
      }).start(() => {
        setCurrentScreenIndex(currentScreenIndex + 1);
        slideAnim.setValue(50);
      });
    } else {
      handleComplete();
    }
  }, [gameContent, currentScreenIndex, slideAnim, handleComplete]);

  const handlePrevious = useCallback(() => {
    if (currentScreenIndex > 0) {
      Animated.timing(slideAnim, {
        toValue: 50,
        duration: 150,
        useNativeDriver: true,
      }).start(() => {
        setCurrentScreenIndex(currentScreenIndex - 1);
        slideAnim.setValue(-50);
      });
    }
  }, [currentScreenIndex, slideAnim]);

  if (!gameContent) {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#008531', '#005F23', '#003814']} style={styles.gradientBackground}>
          <View style={[styles.errorContainer, { paddingTop: insets.top }]}>
            <Text style={styles.errorText}>Game content not found</Text>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    );
  }

  const currentScreen: GameScreen = gameContent.screens[currentScreenIndex];
  const isLastScreen = currentScreenIndex === gameContent.screens.length - 1;

  const displayTitle = language === 'hr' ? (currentScreen.titleHr ?? currentScreen.title) : currentScreen.title;
  const displayContent = language === 'hr' ? (currentScreen.contentHr ?? currentScreen.content) : currentScreen.content;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#008531', '#005F23', '#003814']}
        style={styles.gradientBackground}
      >
        <ScrollView 
          style={styles.scrollContainer}
          contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.headerButton} 
              onPress={() => router.back()}
              testID="back-button"
            >
              <ArrowLeft color="#FFFFFF" size={24} />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <Gamepad2 color="#FFFFFF" size={24} />
            </View>
            <View style={styles.headerSpacer} />
          </View>

          {/* Content */}
          <Animated.View 
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ translateX: slideAnim }],
              },
            ]}
          >
            <View style={styles.mainContent}>
              <View style={styles.titleSection}>
                <Text style={styles.mainTitle}>{displayTitle}</Text>
                <Text style={styles.progressText}>
                  {currentScreenIndex + 1} of {gameContent.screens.length}
                </Text>
              </View>
              
              <View style={styles.textContainer}>
                <Text style={styles.screenContent}>{displayContent}</Text>
              </View>
              
              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleNext}
                testID="next-button"
              >
                <View style={styles.actionButtonContent}>
                  <Sparkles color="#FFFFFF" size={20} />
                  <Text style={styles.actionButtonText}>
                    {isLastScreen ? t('startPlaying') : t('continue')}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Previous Button - Only show when not on first screen */}
          {currentScreenIndex > 0 && (
            <TouchableOpacity
              style={styles.previousButton}
              onPress={handlePrevious}
              testID="previous-button"
            >
              <ArrowLeft color="rgba(255, 255, 255, 0.8)" size={20} />
              <Text style={styles.previousButtonText}>{t('previous')}</Text>
            </TouchableOpacity>
          )}
          
          {/* Bottom padding to ensure content is scrollable */}
          <View style={[styles.bottomPadding, { paddingBottom: insets.bottom }]} />
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    minHeight: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  headerButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  headerCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSpacer: {
    width: 44,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    minHeight: 600,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'stretch',
    paddingVertical: 20,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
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
  actionButton: {
    backgroundColor: '#000000',
    borderRadius: 50,
    paddingVertical: 20,
    paddingHorizontal: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    alignSelf: 'center',
    minWidth: 280,
    marginTop: 30,
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  actionButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  previousButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  previousButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  bottomPadding: {
    height: 40,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#16A34A',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 50,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});