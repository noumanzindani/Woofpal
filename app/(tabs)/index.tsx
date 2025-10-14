import React, { useRef, useMemo, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { getLocalImage } from '@/constants/images';
import { Lock, CheckCircle, PawPrint } from 'lucide-react-native';
import { router } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalization } from '@/hooks/useLocalization';
import { CHECKPOINT_CONTENT } from '@/constants/checkpointContent';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePetStore } from '@/hooks/usePetStore';
import Svg, { Line } from 'react-native-svg';

import { PetNameHeader } from '@/components/PetNameHeader';
import Colors from '@/constants/colors';

interface Checkpoint {
  id: string;
  title: string;
  locked: boolean;
  completed: boolean;
}

interface Level {
  id: number;
  title: string;
  subtitle: string;
  items: Checkpoint[];
}

const LEVELS: Level[] = [
  {
    id: 1,
    title: 'Level 1',
    subtitle: 'theFoundation',
    items: [
      { id: '1-1', title: "Understanding Your Dog's Breed and Personality", locked: false, completed: false },
      { id: '1-2', title: 'Sit', locked: false, completed: false },
      { id: '1-3', title: 'Reduce Jumping on People', locked: false, completed: false },
    ],
  },
  {
    id: 2,
    title: 'Level 2',
    subtitle: 'communicationBasics',
    items: [
      { id: '2-1', title: 'How Dogs Learn (Positive Reinforcement Explained)', locked: false, completed: false },
      { id: '2-2', title: 'Stay', locked: false, completed: false },
      { id: '2-3', title: 'Curbing Excessive Barking', locked: false, completed: false },
    ],
  },
  {
    id: 3,
    title: 'Level 3',
    subtitle: 'confidenceControl',
    items: [
      { id: '3-1', title: 'Dog Body Language & Signals', locked: false, completed: false },
      { id: '3-2', title: 'Come When Called', locked: false, completed: false },
      { id: '3-3', title: 'Preventing Leash Pulling', locked: false, completed: false },
    ],
  },
  {
    id: 4,
    title: 'Level 4',
    subtitle: 'dailyLifeIntegration',
    items: [
      { id: '4-1', title: 'Routine & Structure for a Healthy Dog Life', locked: false, completed: false },
      { id: '4-2', title: 'Down (Lay Down)', locked: false, completed: false },
      { id: '4-3', title: 'Stop Begging at the Table', locked: false, completed: false },
    ],
  },
  {
    id: 5,
    title: 'Level 5',
    subtitle: 'homeBehavior',
    items: [
      { id: '5-1', title: 'Understanding Crate Training and Its Benefits', locked: false, completed: false },
      { id: '5-2', title: 'Leave It', locked: false, completed: false },
      { id: '5-3', title: 'Correcting Chewing on Furniture or Items', locked: false, completed: false },
    ],
  },
  {
    id: 6,
    title: 'Level 6',
    subtitle: 'socialSkills',
    items: [
      { id: '6-1', title: 'How to Socialize Your Dog (Puppy or Adult)', locked: false, completed: false },
      { id: '6-2', title: 'Shake Paw', locked: false, completed: false },
      { id: '6-3', title: 'Prevent Aggression or Reactivity', locked: false, completed: false },
    ],
  },
  {
    id: 7,
    title: 'Level 7',
    subtitle: 'advancedCommands',
    items: [
      { id: '7-1', title: 'Mental Stimulation: Why Bored Dogs Misbehave', locked: false, completed: false },
      { id: '7-2', title: 'Roll Over', locked: false, completed: false },
      { id: '7-3', title: 'Stop Door Dashing', locked: false, completed: false },
    ],
  },
  {
    id: 8,
    title: 'Level 8',
    subtitle: 'independenceTrust',
    items: [
      { id: '8-1', title: 'How Dogs Handle Separation: Anxiety vs. Boredom', locked: false, completed: false },
      { id: '8-2', title: 'Go to Place (Mat Command)', locked: false, completed: false },
      { id: '8-3', title: 'Fixing Attention-Seeking Behavior (Whining, Barking)', locked: false, completed: false },
    ],
  },
  {
    id: 9,
    title: 'Level 9',
    subtitle: 'masteryRealLifeSkills',
    items: [
      { id: '9-1', title: 'How to Read Your Dog in New Environments', locked: false, completed: false },
      { id: '9-2', title: 'Fetch & Drop It', locked: false, completed: false },
      { id: '9-3', title: 'Eliminate Mounting / Humping Behavior', locked: false, completed: false },
    ],
  },
];

function ErrorBoundary({ children }: { children: React.ReactNode }) {
  const [error, setError] = useState<Error | null>(null);
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Something went wrong</Text>
        <Text style={styles.errorText}>{error.message}</Text>
      </View>
    );
  }
  return (
    <View
      onLayout={() => {
        try {
          // noop
        } catch (e) {
          setError(e as Error);
        }
      }}
      style={styles.errorBoundaryContainer}
    >
      {children}
    </View>
  );
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function PawTrail({ width, height }: { width: number; height: number }) {
  const [count, setCount] = useState<number>(14);

  useEffect(() => {
    const next = Math.max(14, Math.floor(height / 120));
    setCount(next);
  }, [height]);

  const items = useMemo(() => {
    const arr: { x: number; y: number; r: string; size: number }[] = [];
    const w = width || SCREEN_WIDTH;
    const h = height || 0;
    const centerX = w / 2;
    const baseAmp = Math.min(80, Math.max(40, w * 0.18));
    const freq = 6.5;
    for (let i = 0; i < count; i++) {
      const t = (i + 1) / (count + 1);
      const localAmp = baseAmp * (0.85 + 0.3 * Math.sin(t * Math.PI * 4));
      const phaseShift = i % 2 === 0 ? 0 : Math.PI;
      const y = t * h;
      const x = centerX + localAmp * Math.sin(freq * Math.PI * t + phaseShift);
      const dx = localAmp * Math.cos(freq * Math.PI * t + phaseShift) * (freq * Math.PI);
      const dy = h / (count + 1);
      const angle = Math.atan2(dy, dx);
      const deg = (angle * 180) / Math.PI;
      const size = 22 + (i % 3) * 3;
      arr.push({ x, y, r: `${deg}deg`, size });
    }
    return arr;
  }, [width, height, count]);

  return (
    <View pointerEvents="none" style={styles.pawTrailContainer} testID="paw-trail">
      {items.map((p, idx) => (
        <View
          key={`paw-${idx}`}
          style={[styles.pawPrintItem, { left: p.x - p.size / 2, top: p.y - p.size / 2, transform: [{ rotate: p.r }] }]}
        >
          <PawPrint color="#000000" size={p.size} />
        </View>
      ))}
    </View>
  );
}

export default function MyJourneyScreen() {
  const petStore = usePetStore();
  const { currentPet } = petStore || { currentPet: null };
  const localization = useLocalization();
  const { language, t } = localization || { language: 'en', t: (key: string) => key };
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.98)).current;
  const [contentSize, setContentSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

  useFocusEffect(
    useCallback(() => {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.98);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 650,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 80,
          friction: 10,
          useNativeDriver: true,
        }),
      ]).start();
      return () => {};
    }, [fadeAnim, scaleAnim])
  );

  const renderRibbon = useCallback((level: Level) => (
    <View key={`ribbon-${level.id}`} style={styles.ribbon}>
      <LinearGradient
        colors={["#3E6A2C", "#00450D"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.ribbonBg}
      >
        <Text style={styles.ribbonTitle}>{t('level')} {level.id}</Text>
        <Text style={styles.ribbonSubtitle}>{t(level.subtitle as keyof typeof t)}</Text>
      </LinearGradient>
    </View>
  ), [t]);

  const handleCheckpointPress = useCallback((item: Checkpoint) => {
    if (item.locked && !item.completed) return;
    
    // Navigate to checkpoint content
    router.push(`/checkpoint/${item.id}`);
  }, []);

  const getCheckpointStatus = useCallback((checkpointId: string) => {
    if (!currentPet) return { locked: true, completed: false };
    
    const completed = currentPet.journeyProgress.completedCheckpoints.includes(checkpointId);
    
    // First checkpoint is always unlocked
    if (checkpointId === '1-1') {
      return { locked: false, completed };
    }
    
    // Get all checkpoints in order
    const allCheckpoints: string[] = [];
    LEVELS.forEach(level => {
      level.items.forEach(item => {
        allCheckpoints.push(item.id);
      });
    });
    
    const currentIndex = allCheckpoints.indexOf(checkpointId);
    if (currentIndex === -1) return { locked: true, completed };
    
    // Check if previous checkpoint is completed
    if (currentIndex === 0) {
      return { locked: false, completed };
    }
    
    const previousCheckpointId = allCheckpoints[currentIndex - 1];
    const previousCompleted = currentPet.journeyProgress.completedCheckpoints.includes(previousCheckpointId);
    
    return { locked: !previousCompleted, completed };
  }, [currentPet]);

  const getCheckpointBackgroundImage = useCallback((checkpointId: string) => {
    const content = CHECKPOINT_CONTENT[checkpointId];
    if (content?.backgroundImage) {
      return content.backgroundImage;
    }
    return { uri: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop&crop=center' };
  }, []);

  const renderItem = useMemo(() => {
    const ItemRenderer = (item: Checkpoint, _globalIndex: number) => {
      const status = getCheckpointStatus(item.id);
      const locked = status.locked && !status.completed;
      const content = CHECKPOINT_CONTENT[item.id];
      const displayTitle = language === 'hr' && content?.title_hr ? content.title_hr : (content?.title ?? item.title);
      const backgroundImage = getCheckpointBackgroundImage(item.id);
      
      return (
        <TouchableOpacity
          key={item.id}
          style={[
            styles.checkpointCard,
            locked && styles.checkpointCardLocked
          ]}
          testID={`checkpoint-${item.id}`}
          onPress={() => handleCheckpointPress({ ...item, ...status })}
          activeOpacity={locked ? 0.3 : 0.8}
          disabled={locked}
        >
          <Image
            source={backgroundImage}
            style={styles.checkpointBackground}
            resizeMode="cover"
          />
          <View style={styles.checkpointOverlay} />
          
          {locked && (
            <View style={styles.lockIconContainer}>
              <Lock color="#FFFFFF" size={20} />
            </View>
          )}
          
          {status.completed && (
            <View style={styles.completedIconContainer}>
              <CheckCircle color="#4ADE80" size={20} />
            </View>
          )}
          
          <View style={styles.checkpointTitleContainer}>
            <Text style={[
              styles.checkpointTitle,
              locked && styles.checkpointTitleLocked
            ]}>{displayTitle}</Text>
          </View>
        </TouchableOpacity>
      );
    };
    return ItemRenderer;
  }, [handleCheckpointPress, getCheckpointStatus, language, getCheckpointBackgroundImage]);

  const ImageCell = useCallback(({ index }: { index: number }) => {
    const src = getLocalImage(index);
    return (
      <View style={styles.imageCard} testID={`image-${index}`}>
        {src ? (
          <Image
            source={src}
            style={styles.image}
            resizeMode="contain"
            onError={() => console.log('[Journey] Image missing', index)}
          />
        ) : (
          <View style={[styles.image, styles.noImageContainer]}> 
            <Text style={styles.noImageText}>No image {index}</Text>
          </View>
        )}
      </View>
    );
  }, []);

  const ConnectionLine = useCallback(({ level, itemIndex }: { level: Level; itemIndex: number }) => {
    if (itemIndex >= level.items.length - 1) return null;
    
    const isVertical = itemIndex === 0; // Connect first to second checkpoint
    const isHorizontal = itemIndex === 1; // Connect second to third checkpoint
    
    if (!isVertical && !isHorizontal) return null;
    
    return (
      <View style={[
        styles.connectionLine,
        isVertical ? styles.verticalLine : styles.horizontalLine
      ]}>
        <Svg 
          width={isVertical ? 2 : 100} 
          height={isVertical ? 100 : 2} 
          style={styles.dashedLine}
        >
          <Line
            x1={0}
            y1={0}
            x2={isVertical ? 0 : 100}
            y2={isVertical ? 100 : 0}
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth={2}
            strokeDasharray="5,5"
          />
        </Svg>
      </View>
    );
  }, []);

  if (!currentPet) {
    return (
      <View style={styles.noPetContainer}>
        <Text style={styles.noPetText}>Please add a pet in Settings to start your journey!</Text>
      </View>
    );
  }

  let imageCounter = 1;

  const rows = LEVELS.flatMap((level) => {
    const titleRow = (
      <View key={`level-title-${level.id}`} style={styles.gridRow}>
        <View style={styles.gridCell} />
        <View style={styles.gridCell}>
          {renderRibbon(level)}
        </View>
        <View style={styles.gridCell} />
      </View>
    );

    const row1 = (
      <View key={`level-${level.id}-row-1`} style={styles.gridRow}>
        <View style={styles.gridCell}>
          {renderItem(level.items[0], 0)}
          <ConnectionLine level={level} itemIndex={0} />
        </View>
        <View style={styles.gridCell} />
        <View style={styles.gridCell}><ImageCell index={imageCounter++} /></View>
      </View>
    );

    const row2 = (
      <View key={`level-${level.id}-row-2`} style={styles.gridRow}>
        <View style={styles.gridCell}><ImageCell index={imageCounter++} /></View>
        <View style={styles.gridCell} />
        <View style={styles.gridCell}>
          {renderItem(level.items[1], 1)}
          <ConnectionLine level={level} itemIndex={1} />
        </View>
      </View>
    );

    const row3 = (
      <View key={`level-${level.id}-row-3`} style={styles.gridRow}>
        <View style={styles.gridCell}>{renderItem(level.items[2], 2)}</View>
        <View style={styles.gridCell} />
        <View style={styles.gridCell}><ImageCell index={imageCounter++} /></View>
      </View>
    );

    return [titleRow, row1, row2, row3];
  });

  return (
    <ErrorBoundary>
      <View style={[styles.container, { paddingTop: insets.top }]}>      
        <PetNameHeader />
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            testID="journeyScroll"
            contentContainerStyle={styles.gridContainer}
            onContentSizeChange={(w, h) => {
              setContentSize({ width: w, height: h });
            }}
          >
            <View style={styles.gridOverlayContainer}>
              <PawTrail width={contentSize.width} height={contentSize.height} />
              <View style={styles.rowsWrapper}>
                {rows.map((row, index) => (
                  <React.Fragment key={`row-${index}`}>
                    {row}
                  </React.Fragment>
                ))}
              </View>
            </View>
          </ScrollView>
        </Animated.View>
      </View>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  gridContainer: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    paddingTop: 8,
  },
  gridOverlayContainer: {
    position: 'relative',
    minHeight: 10,
  },
  pawTrailContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  gridCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    marginHorizontal: 6,
  },
  ribbon: {
    alignSelf: 'center',
    backgroundColor: 'transparent',
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: 12,
    width: '200%',
    marginLeft: '-50%',
  },
  ribbonBg: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    width: '100%',
  },
  ribbonTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  ribbonSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
  },
  imageCard: {
    width: 130,
    height: 150,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  rowsWrapper: {
    zIndex: 1,
  },
  badge: {
    backgroundColor: '#0B0B0B',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  badgeCompleted: {
    backgroundColor: '#1E3A2F',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  checkpointCard: {
    width: 130,
    height: 150,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
    position: 'relative',
  },
  checkpointCardLocked: {
    opacity: 0.6,
  },
  checkpointBackground: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  checkpointOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  lockIconContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    padding: 4,
  },
  completedIconContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    padding: 4,
  },
  checkpointTitleContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  checkpointTitle: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 14,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  checkpointTitleLocked: {
    color: '#CCCCCC',
  },
  noPetContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.light.background,
  },
  noPetText: {
    fontSize: 18,
    textAlign: 'center',
    color: Colors.light.dark,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
    color: '#b91c1c',
  },
  errorText: {
    fontSize: 14,
    color: '#111827',
    textAlign: 'center',
  },
  errorBoundaryContainer: {
    flex: 1,
  },
  connectionLine: {
    position: 'absolute',
    zIndex: -1,
  },
  verticalLine: {
    top: 130,
    left: 65,
  },
  horizontalLine: {
    top: 65,
    right: -50,
  },
  dashedLine: {
    position: 'absolute',
  },
  pawPrintItem: {
    position: 'absolute',
    opacity: 0.6,
  },
  noImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  noImageText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
});