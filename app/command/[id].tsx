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
import { ArrowLeft, Star, Sparkles, Timer, BookOpen } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { COMMANDS_CONTENT, CommandScreen } from '@/constants/commandsContent';
import { useLocalization } from '@/hooks/useLocalization';
import { useKnowledgeStore } from '@/hooks/useKnowledgeStore';

export default function CommandPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { language, t } = useLocalization();
  
  const [currentScreenIndex, setCurrentScreenIndex] = useState<number>(0);
  const { markItemCompleted } = useKnowledgeStore();
  const [showTimer, setShowTimer] = useState<boolean>(false);
  const [showRating, setShowRating] = useState<boolean>(false);
  const [rating, setRating] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(180); // 3 minutes
  const [timerActive, setTimerActive] = useState<boolean>(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const commandContent = COMMANDS_CONTENT[id || ''];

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

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
      setShowRating(true);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [timerActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    setTimerActive(true);
  };

  const handleComplete = useCallback(async () => {
    if (id) {
      await markItemCompleted('commands', id);
    }
    Alert.alert(
      t('commandCompleteTitle'),
      t('commandCompleteBody'),
      [
        {
          text: t('continueLearning'),
          onPress: () => router.back(),
        },
      ]
    );
  }, []);

  const handleNext = useCallback(() => {
    if (!commandContent) return;

    if (currentScreenIndex < commandContent.screens.length - 1) {
      Animated.timing(slideAnim, {
        toValue: -50,
        duration: 150,
        useNativeDriver: true,
      }).start(() => {
        setCurrentScreenIndex(currentScreenIndex + 1);
        slideAnim.setValue(50);
      });
    } else {
      setShowTimer(true);
    }
  }, [commandContent, currentScreenIndex, slideAnim]);

  const handlePrevious = useCallback(() => {
    if (showRating) {
      setShowRating(false);
      setShowTimer(true);
      return;
    }

    if (showTimer) {
      setShowTimer(false);
      setTimerActive(false);
      setTimeLeft(180);
      return;
    }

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
  }, [currentScreenIndex, showTimer, showRating, slideAnim]);

  const handleRatingSubmit = useCallback(() => {
    if (rating >= 4) {
      handleComplete();
    } else {
      Alert.alert(
        t('keepPracticing'),
        t('tryPracticeMore'),
        [{ text: 'OK', onPress: () => router.back() }]
      );
    }
  }, [rating, handleComplete]);

  if (!commandContent) {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#008531', '#005F23', '#003814']} style={styles.gradientBackground}>
          <View style={[styles.errorContainer, { paddingTop: insets.top }]}>
            <Text style={styles.errorText}>Command content not found</Text>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    );
  }

  const currentScreen: CommandScreen = commandContent.screens[currentScreenIndex];
  const isLastScreen = currentScreenIndex === commandContent.screens.length - 1;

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
              <Sparkles color="#FFFFFF" size={24} />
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
            {showRating ? (
              <View style={styles.mainContent}>
                <View style={styles.titleSection}>
                  <Text style={styles.mainTitle}>{t('howDidYourDogPerform')}</Text>
                  <Text style={styles.subtitle}>{t('rateFromOneToFive')}</Text>
                </View>
                
                <View style={styles.starsContainer}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity
                      key={star}
                      style={styles.starButton}
                      onPress={() => setRating(star)}
                      testID={`star-${star}`}
                    >
                      <Star
                        color={star <= rating ? '#FFD700' : 'rgba(255, 255, 255, 0.4)'}
                        fill={star <= rating ? '#FFD700' : 'transparent'}
                        size={44}
                      />
                    </TouchableOpacity>
                  ))}
                </View>

                <Text style={styles.ratingNote}>
                  {t('only45Complete')}
                </Text>

                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    rating === 0 && styles.actionButtonDisabled,
                  ]}
                  onPress={handleRatingSubmit}
                  disabled={rating === 0}
                  testID="submit-rating"
                >
                  <View style={styles.actionButtonContent}>
                    <Sparkles color="#FFFFFF" size={20} />
                    <Text style={styles.actionButtonText}>{t('submitRating')}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            ) : showTimer ? (
              <View style={styles.mainContent}>
                <View style={styles.titleSection}>
                  <Text style={styles.mainTitle}>{t('practiceTime')}</Text>
                  <Text style={styles.subtitle}>{t('practiceSubtitle')}</Text>
                </View>
                
                <View style={styles.timerContainer}>
                  <Timer color="#FFFFFF" size={48} />
                  <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
                  <Text style={styles.timerSubtext}>
                    {timerActive ? (language === 'hr' ? 'Trening u tijeku...' : 'Training in progress...') : (language === 'hr' ? 'Spremni za početak?' : 'Ready to start training?')}
                  </Text>
                </View>
                
                {!timerActive && timeLeft === 180 ? (
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={startTimer}
                    testID="start-timer"
                  >
                    <View style={styles.actionButtonContent}>
                      <Timer color="#FFFFFF" size={20} />
                      <Text style={styles.actionButtonText}>{t('startPractice')}</Text>
                    </View>
                  </TouchableOpacity>
                ) : null}
              </View>
            ) : (
              <View style={styles.mainContent}>
                <View style={styles.titleSection}>
                  <Text style={styles.mainTitle}>{displayTitle}</Text>
                  <Text style={styles.progressText}>
                    {currentScreenIndex + 1} of {commandContent.screens.length}
                  </Text>
                </View>
                
                <View style={styles.textContainer}>
                  <Text style={styles.screenContent}>{displayContent}</Text>
                </View>
                
                {isLastScreen && (
                  <TouchableOpacity
                    style={styles.citationButton}
                    onPress={() => router.push('/sources-references')}
                    testID="citation-button"
                  >
                    <View style={styles.citationContent}>
                      <BookOpen color="rgba(255, 255, 255, 0.9)" size={18} />
                      <View style={styles.citationTextContainer}>
                        <Text style={styles.citationTitle}>{t('viewSourcesReferences')}</Text>
                        <Text style={styles.citationNote}>{t('citationNote')}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                )}
                
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={handleNext}
                  testID="next-button"
                >
                  <View style={styles.actionButtonContent}>
                    <Sparkles color="#FFFFFF" size={20} />
                    <Text style={styles.actionButtonText}>
                      {isLastScreen ? t('startPractice') : t('continue')}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}
          </Animated.View>

          {/* Previous Button - Only show when not on first screen */}
          {(currentScreenIndex > 0 || showTimer || showRating) && (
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
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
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
  citationButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  citationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  citationTextContainer: {
    flex: 1,
  },
  citationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  citationNote: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.75)',
    lineHeight: 16,
  },
  timerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  timerSubtext: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
    justifyContent: 'center',
    width: '70%',
    alignSelf: 'center',
  },
  starButton: {
    padding: 12,
  },
  ratingNote: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: 48,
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
    marginTop: 20,
  },
  actionButtonDisabled: {
    opacity: 0.5,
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