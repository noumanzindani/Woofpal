import React, { useRef, useEffect, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Animated,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Brush,
  Scissors,
  Droplets,
  Zap,
  Smile,
  Ear,
  Heart,
  Brain,
  ShoppingBag,
  Camera,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalization } from '@/hooks/useLocalization';
import { PetNameHeader } from '@/components/PetNameHeader';
import { router } from 'expo-router';
import Colors from '@/constants/colors';
import { getCareBackground } from '@/constants/images';

interface CareSection {
  id: string;
  titleKey: keyof typeof import('@/locales/en').en;
  icon: React.ComponentType<any>;
  colors: string[];
}

const CARE_SECTIONS: CareSection[] = [
  {
    id: 'brushing',
    titleKey: 'brushing',
    icon: Brush,
    colors: ['#FF7B7B', '#F7B267'],
  },
  {
    id: 'grooming',
    titleKey: 'groomingCare',
    icon: Scissors,
    colors: ['#D7FF63', '#89D36B'],
  },
  {
    id: 'bathing',
    titleKey: 'bathing',
    icon: Droplets,
    colors: ['#1E3A2F', '#244B3C'],
  },
  {
    id: 'nail-trim',
    titleKey: 'nailTrim',
    icon: Zap,
    colors: ['#153A2A', '#244B3C'],
  },
  {
    id: 'teeth-cleaning',
    titleKey: 'teethCleaning',
    icon: Smile,
    colors: ['#FFE1DE', '#FF7B7B'],
  },
  {
    id: 'ear-care',
    titleKey: 'earCare',
    icon: Ear,
    colors: ['#C4E58C', '#89D36B'],
  },
  {
    id: 'hygiene',
    titleKey: 'hygiene',
    icon: Heart,
    colors: ['#F7B267', '#FFE1DE'],
  },
  {
    id: 'massage',
    titleKey: 'massage',
    icon: Heart,
    colors: ['#D7FF63', '#FFE1DE'],
  },
  {
    id: 'mental-health',
    titleKey: 'mentalHealth',
    icon: Brain,
    colors: ['#1E3A2F', '#89D36B'],
  },
  {
    id: 'accessories',
    titleKey: 'accessories',
    icon: ShoppingBag,
    colors: ['#244B3C', '#153A2A'],
  },
];

export default function CareScreen() {
  const { t } = useLocalization();
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const renderCareCard = useMemo(() => (section: CareSection, index: number) => {
    const IconComponent = section.icon;

    const handlePress = () => {
      console.log('Care section pressed:', section.titleKey);
      router.push(`/care/${section.id}`);
    };

    return (
      <Animated.View
        key={section.id}
        style={[
          styles.cardContainer,
          {
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
            ],
          },
        ]}
      >
        <TouchableOpacity
          onPress={handlePress}
          activeOpacity={0.9}
          testID={`care-${section.id}`}
        >
          <ImageBackground
            source={getCareBackground((index % 10) + 1) ?? undefined}
            style={styles.card}
            imageStyle={styles.cardImage}
            defaultSource={undefined as unknown as number}
          >
            <LinearGradient
              colors={["rgba(0,0,0,0.4)", "rgba(0,0,0,0.6)"]}
              style={StyleSheet.absoluteFillObject as unknown as any}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <View style={styles.cardContent}>
              <View style={styles.iconContainer}>
                <IconComponent color="#FFFFFF" size={28} />
              </View>
              <Text style={styles.cardTitle}>{t(section.titleKey)}</Text>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </Animated.View>
    );
  }, [fadeAnim, slideAnim, t]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <PetNameHeader />

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('care')}</Text>
          <Text style={styles.subtitle}>{t('careTagline')}</Text>
        </View>
        
        <View style={styles.cardsGrid}>
          {CARE_SECTIONS.map((section, index) => 
            renderCareCard(section, index)
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 16,
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: Colors.light.dark,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#3B3B3B',
  },
  cardsGrid: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardContainer: {
    width: '48%',
    marginBottom: 16,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    aspectRatio: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 10,
  },
  cardImage: {
    borderRadius: 20,
    resizeMode: 'cover',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 18,
  },
});