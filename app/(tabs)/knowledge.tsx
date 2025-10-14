import React, { useRef, useEffect, useMemo, useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Animated,
  Image,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Command, Gamepad2, Lightbulb, Wrench, ArrowLeft, Heart } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useLocalization } from '@/hooks/useLocalization';
import { PetNameHeader } from '@/components/PetNameHeader';
import { useKnowledgeStore, KnowledgeItem, Command as CommandType } from '@/hooks/useKnowledgeStore';
import Colors from '@/constants/colors';


interface KnowledgeSection {
  id: string;
  titleKey: keyof typeof import('@/locales/en').en;
  icon: React.ComponentType<any>;
  colors: string[];
  description: string;
}

const KNOWLEDGE_SECTIONS: KnowledgeSection[] = [
  {
    id: 'programs',
    titleKey: 'programs',
    icon: Lightbulb,
    colors: ['#FF7B7B', '#F7B267'],
    description: 'sectionProgramsDesc',
  },
  {
    id: 'commands',
    titleKey: 'commands',
    icon: Command,
    colors: ['#3E6A2C', '#153A2A'],
    description: 'sectionCommandsDesc',
  },
  {
    id: 'games',
    titleKey: 'games',
    icon: Gamepad2,
    colors: ['#1E3A2F', '#89D36B'],
    description: 'sectionGamesDesc',
  },
  {
    id: 'solving-problems',
    titleKey: 'solvingProblems',
    icon: Wrench,
    colors: ['#244B3C', '#D7FF63'],
    description: 'sectionSolvingProblemsDesc',
  },
];

type ViewMode = 'sections' | 'programs' | 'commands' | 'games' | 'solving-problems';

export default function KnowledgeScreen() {
  const { t } = useLocalization();
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const [viewMode, setViewMode] = useState<ViewMode>('sections');
  const [currentFilter, setCurrentFilter] = useState<'all' | 'completed' | 'favourite'>('all');
  
  const {
    programs,
    commands,
    games,
    solvingProblems,
    filterItems,
    toggleFavourite,
  } = useKnowledgeStore();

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

  const getCurrentItems = () => {
    switch (viewMode) {
      case 'programs':
        return filterItems(programs, currentFilter);
      case 'commands':
        return filterItems(commands, currentFilter);
      case 'games':
        return filterItems(games, currentFilter);
      case 'solving-problems':
        return filterItems(solvingProblems, currentFilter);
      default:
        return [];
    }
  };

  const getAvailableFilters = (): Array<'all' | 'completed' | 'favourite'> => {
    if (viewMode === 'games') {
      return ['all', 'favourite'];
    }
    return ['all', 'completed', 'favourite'];
  };

  const handleSectionPress = useCallback((sectionId: string) => {
    setViewMode(sectionId as ViewMode);
    setCurrentFilter('all');
  }, []);

  const handleItemPress = (item: KnowledgeItem | CommandType) => {
    console.log('Item pressed:', item.id, 'Category:', viewMode);
    
    // Navigate to the appropriate tutorial page based on the section
    switch (viewMode) {
      case 'programs':
        router.push(`/program/${item.id}`);
        break;
      case 'commands':
        router.push(`/command/${item.id}`);
        break;
      case 'games':
        router.push(`/game/${item.id}`);
        break;
      case 'solving-problems':
        router.push(`/problem/${item.id}`);
        break;
      default:
        console.log('Unknown section:', viewMode);
    }
  };

  const handleFavoritePress = (itemId: string) => {
    if (!itemId?.trim()) return;
    
    const sectionMap = {
      'programs': 'programs' as const,
      'commands': 'commands' as const,
      'games': 'games' as const,
      'solving-problems': 'solvingProblems' as const,
    };
    
    const section = sectionMap[viewMode as keyof typeof sectionMap];
    if (section) {
      toggleFavourite(section, itemId);
    }
  };

  const KnowledgeCard = useMemo(() => {
    const Component = ({ section }: { section: KnowledgeSection }) => {
    const IconComponent = section.icon;

    const handlePress = () => {
      handleSectionPress(section.id);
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
          testID={`knowledge-${section.id}`}
        >
          <LinearGradient
            colors={section.colors as [string, string]}
            style={styles.card}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.cardContent}>
              <View style={styles.iconContainer}>
                <IconComponent color="#FFFFFF" size={32} />
              </View>
              <Text style={styles.cardTitle}>{t(section.titleKey)}</Text>
              <Text style={styles.cardDescription}>{t(section.description as any)}</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
    };
    Component.displayName = 'KnowledgeCard';
    return Component;
  }, [fadeAnim, slideAnim, t, handleSectionPress]);

  const renderKnowledgeCard = (section: KnowledgeSection) => (
    <KnowledgeCard key={section.id} section={section} />
  );

  const formatTitleFromKey = useCallback((key: string): string => {
    const localized = t(key as any);
    if (localized && localized !== key) return localized;
    const withSpaces = key
      .replace(/[-_]/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .trim();
    return withSpaces
      .split(' ')
      .filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }, [t]);

  const renderItemCard = ({ item }: { item: KnowledgeItem | CommandType }) => {
    const isCompleted = item.isCompleted;
    const isFavorite = item.isFavourite;
    const inProgress = item.progress > 0 && !item.isCompleted;
    const displayTitle = formatTitleFromKey(item.titleKey);

    return (
      <TouchableOpacity
        style={styles.itemCard}
        onPress={() => handleItemPress(item)}
        activeOpacity={0.8}
      >
        <View style={styles.itemImageContainer}>
          {item.imageUrl ? (
            <Image 
              source={typeof item.imageUrl === 'string' ? { uri: item.imageUrl } : item.imageUrl} 
              style={styles.itemImage}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.itemImage, { backgroundColor: Colors.light.lime }]} />
          )}
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => handleFavoritePress(item.id)}
          >
            <Heart 
              size={20} 
              color={isFavorite ? '#FF6B6B' : '#FFFFFF'} 
              fill={isFavorite ? '#FF6B6B' : 'transparent'}
            />
          </TouchableOpacity>
          {isCompleted && (
            <View style={styles.completedBadge}>
              <Text style={styles.completedText}>✓</Text>
            </View>
          )}
          {inProgress && (
            <View style={styles.progressBadge}>
              <Text style={styles.progressText}>•••</Text>
            </View>
          )}
        </View>
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {displayTitle}
          </Text>
          <Text style={styles.itemDescription} numberOfLines={2}>
            {item.description}
          </Text>
          {item.progress > 0 && (
            <View style={styles.progressBar}>
              <View 
                style={[styles.progressFill, { width: `${item.progress}%` }]} 
              />
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderFilterButton = (filter: 'all' | 'completed' | 'favourite') => {
    if (!filter?.trim()) return null;
    const isActive = currentFilter === filter;
    const filterLabels: Record<'all' | 'completed' | 'favourite', string> = {
      all: t('all' as any) ?? 'All',
      completed: t('completed' as any) ?? 'Completed',
      favourite: t('favorite' as any) ?? 'Favorite',
    };

    return (
      <TouchableOpacity
        key={filter}
        style={[styles.filterButton, isActive && styles.activeFilterButton]}
        onPress={() => setCurrentFilter(filter)}
      >
        <Text style={[styles.filterText, isActive && styles.activeFilterText]}>
          {filterLabels[filter]}
        </Text>
      </TouchableOpacity>
    );
  };

  if (viewMode === 'sections') {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <PetNameHeader />
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>{t('knowledge')}</Text>
            <Text style={styles.subtitle}>{t('expandKnowledge' as any)}</Text>
          </View>
          
          <View style={styles.cardsContainer}>
            {KNOWLEDGE_SECTIONS.map((section) => {
              if (!section?.id?.trim()) return null;
              return renderKnowledgeCard(section);
            })}
          </View>
        </ScrollView>
      </View>
    );
  }

  const currentSection = KNOWLEDGE_SECTIONS.find(s => s.id === viewMode);
  const currentItems = getCurrentItems();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.sectionHeader}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setViewMode('sections')}
        >
          <ArrowLeft size={24} color={Colors.light.dark} />
        </TouchableOpacity>
        <Text style={styles.sectionTitle}>
          {currentSection ? t(currentSection.titleKey) : ''}
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        horizontal 
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}
        showsHorizontalScrollIndicator={false}
      >
        {getAvailableFilters().map(renderFilterButton)}
      </ScrollView>

      <FlatList
        data={currentItems}
        renderItem={renderItemCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.itemsContainer}
        columnWrapperStyle={styles.itemsRow}
        showsVerticalScrollIndicator={false}
      />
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
  cardsContainer: {
    paddingHorizontal: 20,
  },
  cardContainer: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: Colors.light.card,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 10,
  },
  cardContent: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(0,0,0,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  cardDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Section view styles
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.light.background,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.dark,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  // Filters
  filtersContainer: {
    height: 68,
    marginBottom: 16,
  },
  filtersContent: {
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 8,
    height: 44,
    justifyContent: 'center',
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginRight: 12,
    minWidth: 80,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeFilterButton: {
    backgroundColor: Colors.light.tint,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.dark,
    textAlign: 'center',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  // Items grid
  itemsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  itemsRow: {
    justifyContent: 'space-between',
  },
  itemCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  itemImageContainer: {
    position: 'relative',
    height: 120,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  progressBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#FF9800',
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  itemContent: {
    padding: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.dark,
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.light.tint,
    borderRadius: 2,
  },
});