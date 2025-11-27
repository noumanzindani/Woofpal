import React, { useRef, useEffect, useCallback, useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  MapPin, 
  Command, 
  Droplets, 
  UtensilsCrossed,
  Calendar,
  Plus,
  Check,
  Bell,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalization } from '@/hooks/useLocalization';
import { usePetStore } from '@/hooks/usePetStore';
import { PetNameHeader } from '@/components/PetNameHeader';
import { CalendarModal } from '@/components/CalendarModal';
import { useCalendar, CalendarEvent } from '@/hooks/useCalendarStore';
import { notificationService } from '@/lib/notifications';
import Colors from '@/constants/colors';

type DailyKey = 'walk' | 'commands' | 'water' | 'food';

interface DailyTask {
  id: DailyKey;
  titleKey: keyof typeof import('@/locales/en').en;
  descKey: keyof typeof import('@/locales/en').en;
  icon: React.ComponentType<any>;
  color: string;
  completed: boolean;
}

export default function TasksScreen() {
  const { t } = useLocalization();
  const { currentPet, updateDailyTasks } = usePetStore();
  const { getAllUpcomingEvents } = useCalendar();
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const [showCalendarModal, setShowCalendarModal] = React.useState<boolean>(false);
  const [upcoming, setUpcoming] = useState<CalendarEvent[]>([]);
  const [optimisticTasks, setOptimisticTasks] = useState<Record<DailyKey, boolean>>({ walk: false, commands: false, water: false, food: false });
  const [optimisticDate, setOptimisticDate] = useState<string>('');

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const refreshUpcoming = useCallback(async () => {
    try {
      const list = await getAllUpcomingEvents(30);
      setUpcoming(list);
    } catch (e) {
      console.log('Failed to load upcoming events', e);
    }
  }, [getAllUpcomingEvents]);

  useEffect(() => {
    refreshUpcoming();
  }, [refreshUpcoming]);

  useEffect(() => {
    if (!showCalendarModal) {
      refreshUpcoming();
    }
  }, [showCalendarModal, refreshUpcoming]);

  useEffect(() => {
    const today = new Date().toDateString();
    const isToday = currentPet?.dailyTasks.date === today;
    const next: Record<DailyKey, boolean> = {
      walk: isToday ? currentPet?.dailyTasks.walk ?? false : false,
      commands: isToday ? currentPet?.dailyTasks.commands ?? false : false,
      water: isToday ? currentPet?.dailyTasks.water ?? false : false,
      food: isToday ? currentPet?.dailyTasks.food ?? false : false,
    };
    setOptimisticTasks(next);
    setOptimisticDate(today);
  }, [currentPet]);

  const getDailyTasks = useCallback((): DailyTask[] => {
    return [
      {
        id: 'walk',
        titleKey: 'walkPet',
        descKey: 'walkPetDesc',
        icon: MapPin,
        color: '#1E3A2F',
        completed: optimisticTasks.walk,
      },
      {
        id: 'commands',
        titleKey: 'learnCommand',
        descKey: 'learnCommandDesc',
        icon: Command,
        color: '#244B3C',
        completed: optimisticTasks.commands,
      },
      {
        id: 'water',
        titleKey: 'provideWater',
        descKey: 'provideWaterDesc',
        icon: Droplets,
        color: '#89D36B',
        completed: optimisticTasks.water,
      },
      {
        id: 'food',
        titleKey: 'provideFood',
        descKey: 'provideFoodDesc',
        icon: UtensilsCrossed,
        color: '#F7B267',
        completed: optimisticTasks.food,
      },
    ];
  }, [optimisticTasks]);

  const handleTaskToggle = useCallback(async (taskId: DailyKey) => {
    if (!currentPet || !taskId?.trim()) return;

    try {
      const currentValue = getDailyTasks().find(task => task.id === taskId)?.completed || false;
      const nextValue = !currentValue;
      setOptimisticTasks(prev => ({ ...prev, [taskId]: nextValue }));
      
      // Update the task
      await updateDailyTasks({ [taskId]: nextValue, date: optimisticDate } as any);
      
      // Send notification if task was completed
      if (nextValue) {
        const taskName = t(getDailyTasks().find(task => task.id === taskId)?.titleKey || 'tasks');
        await notificationService.scheduleTaskCompletionNotification(taskName);
        
        // Check if all tasks are completed for streak milestone
        const allTasksCompleted = getDailyTasks().every(task => 
          task.id === taskId ? nextValue : optimisticTasks[task.id]
        );
        
        if (allTasksCompleted) {
          // Calculate streak (simplified - you might want to implement proper streak tracking)
          // Note: streakDays is not currently part of Pet type, but can be added later
          // const streakDays = currentPet?.streakDays || 0;
          // if (streakDays > 0 && streakDays % 7 === 0) { // Every 7 days
          //   await notificationService.scheduleStreakMilestoneNotification(streakDays);
          // }
        }
      }
    } catch (e) {
      console.log('handleTaskToggle error', e);
      // Revert optimistic update on error
      const currentValue = getDailyTasks().find(task => task.id === taskId)?.completed || false;
      setOptimisticTasks(prev => ({ ...prev, [taskId]: currentValue }));
    }
  }, [currentPet, getDailyTasks, updateDailyTasks, optimisticDate, t, optimisticTasks]);

  const renderTaskCard = useCallback((task: DailyTask, index: number) => {
    const IconComponent = task.icon;

    const handlePress = () => {
      handleTaskToggle(task.id);
    };

    return (
      <Animated.View
        key={task.id}
        style={[
          styles.taskContainer,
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
          testID={`task-${task.id}`}
        >
          <View style={[
            styles.taskCard,
            { backgroundColor: task.completed ? task.color : Colors.light.card }
          ]}>
            <View style={styles.taskContent}>
              <View style={[
                styles.taskIconContainer,
                { backgroundColor: task.completed ? 'rgba(255, 255, 255, 0.2)' : '#00000010' }
              ]}>
                <IconComponent 
                  color={task.completed ? '#FFFFFF' : task.color} 
                  size={24} 
                />
              </View>
              
              <View style={styles.taskInfo}>
                <Text style={[
                  styles.taskTitle,
                  { color: task.completed ? '#FFFFFF' : Colors.light.dark }
                ]}>
                  {t(task.titleKey)}
                </Text>
                <Text style={[
                  styles.taskDescription,
                  { color: task.completed ? 'rgba(255, 255, 255, 0.85)' : '#3B3B3B' }
                ]}>
                  {t(task.descKey)}
                </Text>
              </View>

              <View style={[
                styles.checkContainer,
                { backgroundColor: task.completed ? 'rgba(255, 255, 255, 0.2)' : '#00000010' }
              ]}>
                {task.completed && (
                  <Check color="#FFFFFF" size={20} />
                )}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }, [fadeAnim, slideAnim, t, handleTaskToggle]);

  if (!currentPet) {
    return (
      <View style={styles.noPetContainer}>
        <Text style={styles.noPetText}>Please add a pet in Settings to view tasks!</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>      
      <PetNameHeader />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('dailyTasks')}</Text>
          <Text style={styles.subtitle}>{t('careTagline')}</Text>
        </View>

        <View style={styles.tasksContainer}>
          {getDailyTasks().map((task, index) => {
            if (!task?.id?.trim()) return null;
            return renderTaskCard(task, index);
          })}
        </View>

        <View style={styles.eventsSection}>
          <Text style={styles.sectionTitle}>{t('upcomingEvents')}</Text>
          {upcoming.length > 0 ? (
            <View style={styles.eventsContainer}>
              {upcoming.map((event) => {
                const eventDate = new Date(event.date);
                eventDate.setHours(event.time.getHours(), event.time.getMinutes());
                const isToday = eventDate.toDateString() === new Date().toDateString();
                const isTomorrow = eventDate.toDateString() === new Date(Date.now() + 24 * 60 * 60 * 1000).toDateString();
                
                let dateLabel = eventDate.toLocaleDateString();
                if (isToday) dateLabel = 'Today';
                else if (isTomorrow) dateLabel = 'Tomorrow';
                
                return (
                  <View key={event.id} style={styles.eventCard}>
                    <View style={styles.eventInfo}>
                      <Text style={styles.eventTitle}>{event.title}</Text>
                      <Text style={styles.eventTime}>
                        {dateLabel} at {event.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · {event.petName ?? ''}
                      </Text>
                    </View>
                    {event.notificationsEnabled && (
                      <Bell color={Colors.light.tint} size={16} />
                    )}
                  </View>
                );
              })}
            </View>
          ) : (
            <Text style={styles.noEventsText}>{t('noUpcomingEvents')}</Text>
          )}
        </View>

        <View style={styles.calendarSection}>
          <TouchableOpacity 
            style={styles.calendarButton}
            onPress={() => setShowCalendarModal(true)}
          >
            <LinearGradient
              colors={[Colors.light.dark, '#1E3A2F']}
              style={styles.calendarGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Calendar color="#FFFFFF" size={24} />
              <Text style={styles.calendarText}>{t('calendar')}</Text>
              <Plus color="#FFFFFF" size={20} />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      <CalendarModal 
        visible={showCalendarModal}
        onClose={() => setShowCalendarModal(false)}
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
    paddingBottom: 20,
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
  tasksContainer: {
    paddingHorizontal: 20,
  },
  taskContainer: {
    marginBottom: 14,
  },
  taskCard: {
    borderRadius: 18,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 8,
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  taskDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
  checkContainer: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventsSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.light.dark,
    marginBottom: 12,
  },
  eventsContainer: {
    gap: 8,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.dark,
    marginBottom: 2,
  },
  eventTime: {
    fontSize: 14,
    color: '#666',
  },
  noEventsText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 20,
  },
  calendarSection: {
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  calendarButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  calendarGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    gap: 12,
  },
  calendarText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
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
});