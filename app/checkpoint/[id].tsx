import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
  Linking,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Star, Sparkles } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { getCheckpointContent, CheckpointScreen as CheckpointScreenType } from '@/constants/checkpointContent';
import { usePetStore } from '@/hooks/usePetStore';
import { ConfettiAnimation } from '@/components/ConfettiAnimation';
import { useLocalization } from '@/hooks/useLocalization';

export default function CheckpointPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { currentPet, updatePetProgress } = usePetStore();
  const { language } = useLocalization();
  
  const [currentScreenIndex, setCurrentScreenIndex] = useState<number>(0);
  const [showRating, setShowRating] = useState<boolean>(false);
  const [rating, setRating] = useState<number>(0);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const checkpointContent = getCheckpointContent(id || '');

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
    if (!currentPet || !id) return;

    await updatePetProgress(id, true);

    const levelStr = (id.includes('-') ? id.split('-')[0] : '1');
    const level = Number(levelStr);
    const requiredIds: string[] = [`${level}-1`, `${level}-2`, `${level}-3`];
    const completedCheckpoints = Array.from(new Set([...
      currentPet.journeyProgress.completedCheckpoints,
      id,
    ]));
    const isLevelComplete = requiredIds.every(cid => completedCheckpoints.includes(cid));

    if (isLevelComplete && level > 0) {
      setShowConfetti(true);
      setTimeout(() => {
        const title = `🎉 LEVEL ${level} COMPLETED`;
        const messages: Record<number, { en: string; hr: string }> = {
          1: {
            en: "Congratulations! You've completed Level 1: The Foundation. You've built a foundation rooted in understanding, communication, and impulse control.",
            hr: 'Čestitamo! Završili ste Razinu 1: Temelji. Izgradili ste temelje utemeljene na razumijevanju, komunikaciji i kontroli impulsa.',
          },
          2: {
            en: 'Awesome! Level 2: Communication Basics completed. Your timing, clarity and reward mechanics are taking shape.',
            hr: 'Odlično! Razina 2: Osnove komunikacije je završena. Vaš tajming, jasnoća i način nagrađivanja dobivaju oblik.',
          },
          3: {
            en: 'Great progress! Level 3: Confidence & Control completed. You and your dog are building resilience and focus.',
            hr: 'Sjajan napredak! Razina 3: Samopouzdanje i kontrola je završena. Vi i vaš pas gradite izdržljivost i fokus.',
          },
          4: {
            en: 'Well done! Level 4: Daily Life Integration completed. Skills are flowing into everyday moments.',
            hr: 'Bravo! Razina 4: Integracija u svakodnevicu je završena. Vještine prelaze u svakodnevne trenutke.',
          },
          5: {
            en: 'Fantastic! Level 5: Home Behavior completed. Calm routines at home are paying off.',
            hr: 'Fantastično! Razina 5: Ponašanje u domu je završena. Mirne rutine kod kuće daju rezultate.',
          },
          6: {
            en: 'Super! Level 6: Social Skills completed. Your dog is navigating the world with more ease.',
            hr: 'Super! Razina 6: Društvene vještine je završena. Vaš pas se lakše snalazi u svijetu.',
          },
          7: {
            en: 'Impressive! Level 7: Advanced Commands completed. Precision and cooperation are shining.',
            hr: 'Impresivno! Razina 7: Napredne naredbe je završena. Preciznost i suradnja dolaze do izražaja.',
          },
          8: {
            en: 'Amazing! Level 8: Independence & Trust completed. Calm confidence is becoming the norm.',
            hr: 'Nevjerojatno! Razina 8: Samostalnost i povjerenje je završena. Mirno samopouzdanje postaje norma.',
          },
          9: {
            en: 'Masterful! Level 9: Mastery & Real-Life Skills completed. You and your dog are a true team.',
            hr: 'Majstorski! Razina 9: Majstorstvo i vještine u stvarnom životu je završena. Vi i vaš pas ste pravi tim.',
          },
        };
        const msg = messages[level] ?? {
          en: `Level ${level} completed — keep going!`,
          hr: `Razina ${level} završena — nastavite tako!`,
        };
        const displayMessage = language === 'hr' ? msg.hr : msg.en;
        const buttonText = language === 'hr' ? 'Nastavi' : 'Continue';
        Alert.alert(
          title,
          displayMessage,
          [
            {
              text: buttonText,
              onPress: () => router.replace('/(tabs)'),
            },
          ]
        );
      }, 1000);
    } else {
      const checkpointTitle = language === 'hr' ? '🎉 Završena lekcija!' : '🎉 Checkpoint Complete!';
      const checkpointMessage = language === 'hr' ? 'Bravo! Završili ste ovu lekciju.' : 'Great job! You\'ve completed this checkpoint.';
      const buttonText = language === 'hr' ? 'Nastavi' : 'Continue';
      Alert.alert(
        checkpointTitle,
        checkpointMessage,
        [
          {
            text: buttonText,
            onPress: () => router.replace('/(tabs)'),
          },
        ]
      );
    }
  }, [currentPet, id, updatePetProgress, language]);

  const handleNext = useCallback(() => {
    if (!checkpointContent) return;

    if (currentScreenIndex < checkpointContent.screens.length - 1) {
      Animated.timing(slideAnim, {
        toValue: -50,
        duration: 150,
        useNativeDriver: true,
      }).start(() => {
        setCurrentScreenIndex(currentScreenIndex + 1);
        slideAnim.setValue(50);
      });
    } else if (checkpointContent.hasRating) {
      setShowRating(true);
    } else {
      handleComplete();
    }
  }, [checkpointContent, currentScreenIndex, slideAnim, handleComplete]);

  const handlePrevious = useCallback(() => {
    if (showRating) {
      setShowRating(false);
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
  }, [currentScreenIndex, showRating, slideAnim]);

  const handleRatingSubmit = useCallback(() => {
    if (rating >= 4) {
      handleComplete();
    } else {
      Alert.alert(
        'Keep Practicing!',
        'Try practicing a bit more before moving on to the next checkpoint.',
        [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
      );
    }
  }, [rating, handleComplete]);

  if (!checkpointContent) {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#008531', '#005F23', '#003814']} style={styles.gradientBackground}>
          <View style={[styles.errorContainer, { paddingTop: insets.top }]}>
            <Text style={styles.errorText}>Checkpoint content not found</Text>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    );
  }

  const currentScreen: CheckpointScreenType = checkpointContent.screens[currentScreenIndex];
  const isLastScreen = currentScreenIndex === checkpointContent.screens.length - 1;

  const displayTitle = language === 'hr' ? (currentScreen.title_hr ?? currentScreen.title) : currentScreen.title;
  const displayContent = language === 'hr' ? (currentScreen.content_hr ?? currentScreen.content) : currentScreen.content;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#008531', '#005F23', '#003814']}
        style={styles.gradientBackground}
      >
        <ConfettiAnimation show={showConfetti} />
        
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
                  <Text style={styles.mainTitle}>How did your dog perform?</Text>
                  <Text style={styles.subtitle}>Rate from 1-5 stars</Text>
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
                        size={36}
                      />
                    </TouchableOpacity>
                  ))}
                </View>

                <Text style={styles.ratingNote}>
                  Only 4 and 5 star ratings complete the checkpoint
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
                    <Text style={styles.actionButtonText}>Submit Rating</Text>
                  </View>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.mainContent}>
                <View style={styles.titleSection}>
                  <Text style={styles.mainTitle}>{displayTitle}</Text>
                  <Text style={styles.progressText}>
                    {currentScreenIndex + 1} of {checkpointContent.screens.length}
                  </Text>
                </View>
                
                <View style={styles.textContainer}>
                  {currentScreen.id === 9 && (['1-3', '2-1', '2-3', '3-1', '3-2', '3-3', '4-1', '4-3', '5-1', '5-2', '5-3', '6-1', '6-3', '7-1', '7-3', '8-1', '8-2', '8-3', '9-1', '9-3'].includes(id || '')) ? (
                    <ReferenceText content={displayContent} />
                  ) : (
                    <Text style={styles.screenContent}>{displayContent}</Text>
                  )}
                </View>
                
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={handleNext}
                  testID="next-button"
                >
                  <View style={styles.actionButtonContent}>
                    <Sparkles color="#FFFFFF" size={20} />
                    <Text style={styles.actionButtonText}>
                      {isLastScreen ? (checkpointContent.hasRating ? 'Rate Performance' : 'Complete') : 'Continue'}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}
          </Animated.View>

          {/* Previous Button - Only show when not on first screen */}
          {(currentScreenIndex > 0 || showRating) && (
            <TouchableOpacity
              style={styles.previousButton}
              onPress={handlePrevious}
              testID="previous-button"
            >
              <ArrowLeft color="rgba(255, 255, 255, 0.8)" size={20} />
              <Text style={styles.previousButtonText}>Previous</Text>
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
  starsContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    gap: 8,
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
    marginTop: 30,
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
  referenceText: {
    fontSize: 14,
    lineHeight: 22,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'left',
    fontStyle: 'italic',
    paddingHorizontal: 8,
  },
  linkText: {
    color: 'rgba(255, 255, 255, 0.8)',
    textDecorationLine: 'underline',
  },
});

// Component to render reference text with clickable links
function ReferenceText({ content }: { content: string }) {
  // Split content by quotes to find the "Sources & References" text
  const quotedText = '"Sources & References"';
  const parts = content.split(quotedText);
  
  if (parts.length === 2) {
    return (
      <View>
        <Text style={styles.referenceText}>
          {parts[0]}
        </Text>
        <TouchableOpacity onPress={() => router.push('/sources-references')}>
          <Text style={[styles.referenceText, styles.linkText]}>&quot;Sources &amp; References&quot;</Text>
        </TouchableOpacity>
        <Text style={styles.referenceText}>
          {parts[1]}
        </Text>
      </View>
    );
  }
  
  return <Text style={styles.referenceText}>{content}</Text>;
}