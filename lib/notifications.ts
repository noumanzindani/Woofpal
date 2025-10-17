import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export interface NotificationSettings {
  dailyTaskReminders: boolean;
  streakReminders: boolean;
  reminderTime: string; // Format: "HH:MM"
  streakReminderTime: string; // Format: "HH:MM"
}

const DEFAULT_SETTINGS: NotificationSettings = {
  dailyTaskReminders: true,
  streakReminders: true,
  reminderTime: '09:00',
  streakReminderTime: '20:00',
};

const STORAGE_KEY = 'notification_settings';

class NotificationService {
  private settings: NotificationSettings = DEFAULT_SETTINGS;
  private isInitialized = false;

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Request permissions
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.warn('[NotificationService] Permission not granted for notifications');
        return;
      }

      // Load settings
      await this.loadSettings();

      // Cancel all existing notifications and reschedule
      await this.cancelAllNotifications();
      await this.scheduleDailyNotifications();

      this.isInitialized = true;
      console.log('[NotificationService] Initialized successfully');
    } catch (error) {
      console.error('[NotificationService] Failed to initialize:', error);
    }
  }

  private async loadSettings(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.settings = { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
      }
    } catch (error) {
      console.error('[NotificationService] Failed to load settings:', error);
    }
  }

  async updateSettings(newSettings: Partial<NotificationSettings>): Promise<void> {
    this.settings = { ...this.settings, ...newSettings };
    
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
      
      // Reschedule notifications with new settings
      await this.cancelAllNotifications();
      if (this.settings.dailyTaskReminders || this.settings.streakReminders) {
        await this.scheduleDailyNotifications();
      }
    } catch (error) {
      console.error('[NotificationService] Failed to update settings:', error);
    }
  }

  getSettings(): NotificationSettings {
    return { ...this.settings };
  }

  async scheduleDailyNotifications(): Promise<void> {
    if (!this.isInitialized) {
      console.warn('[NotificationService] Not initialized. Call initialize() first.');
      return;
    }

    try {
      // Schedule daily task reminder
      if (this.settings.dailyTaskReminders) {
        await this.scheduleDailyTaskReminder();
      }

      // Schedule streak reminder
      if (this.settings.streakReminders) {
        await this.scheduleStreakReminder();
      }

      console.log('[NotificationService] Daily notifications scheduled');
    } catch (error) {
      console.error('[NotificationService] Failed to schedule notifications:', error);
    }
  }

  private async scheduleDailyTaskReminder(): Promise<void> {
    const [hours, minutes] = this.settings.reminderTime.split(':').map(Number);
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🐾 Daily Tasks Reminder',
        body: 'Don\'t forget to complete your pet\'s daily tasks! Walk, feed, train, and provide water.',
        data: { type: 'daily_tasks' },
      },
      trigger: {
        hour: hours,
        minute: minutes,
        repeats: true,
      },
    });
  }

  private async scheduleStreakReminder(): Promise<void> {
    const [hours, minutes] = this.settings.streakReminderTime.split(':').map(Number);
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🔥 Keep Your Streak Alive!',
        body: 'Complete your daily tasks to maintain your streak and keep your pet happy!',
        data: { type: 'streak_reminder' },
      },
      trigger: {
        hour: hours,
        minute: minutes,
        repeats: true,
      },
    });
  }

  async scheduleTaskCompletionNotification(taskName: string): Promise<void> {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '✅ Task Completed!',
        body: `Great job! You've completed: ${taskName}`,
        data: { type: 'task_completed', taskName },
      },
      trigger: null, // Show immediately
    });
  }

  async scheduleStreakMilestoneNotification(streakDays: number): Promise<void> {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `🎉 ${streakDays} Day Streak!`,
        body: `Amazing! You've maintained your streak for ${streakDays} days. Keep it up!`,
        data: { type: 'streak_milestone', days: streakDays },
      },
      trigger: null, // Show immediately
    });
  }

  async cancelAllNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  async getScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    return await Notifications.getAllScheduledNotificationsAsync();
  }

  // Croatian translations
  getLocalizedNotificationContent(type: string, language: string = 'en'): { title: string; body: string } {
    const translations = {
      en: {
        daily_tasks: {
          title: '🐾 Daily Tasks Reminder',
          body: 'Don\'t forget to complete your pet\'s daily tasks! Walk, feed, train, and provide water.',
        },
        streak_reminder: {
          title: '🔥 Keep Your Streak Alive!',
          body: 'Complete your daily tasks to maintain your streak and keep your pet happy!',
        },
        task_completed: {
          title: '✅ Task Completed!',
          body: 'Great job! You\'ve completed your daily task.',
        },
        streak_milestone: {
          title: '🎉 Amazing Streak!',
          body: 'You\'ve maintained your streak! Keep it up!',
        },
      },
      hr: {
        daily_tasks: {
          title: '🐾 Podsjetnik za Dnevne Zadatke',
          body: 'Ne zaboravite završiti dnevne zadatke vašeg ljubimca! Šetnja, hranjenje, trening i voda.',
        },
        streak_reminder: {
          title: '🔥 Održite Svoj Niz!',
          body: 'Završite dnevne zadatke da održite svoj niz i zadržite ljubimca sretnim!',
        },
        task_completed: {
          title: '✅ Zadatak Završen!',
          body: 'Odličan posao! Završili ste svoj dnevni zadatak.',
        },
        streak_milestone: {
          title: '🎉 Nevjerojatan Niz!',
          body: 'Održali ste svoj niz! Nastavite tako!',
        },
      },
    };

    return translations[language as keyof typeof translations]?.[type as keyof typeof translations.en] || 
           translations.en[type as keyof typeof translations.en];
  }
}

export const notificationService = new NotificationService();
