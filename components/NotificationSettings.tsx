import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Bell, Clock } from 'lucide-react-native';
import { useLocalization } from '@/hooks/useLocalization';
import { notificationService, NotificationSettings } from '@/lib/notifications';
import Colors from '@/constants/colors';

interface NotificationSettingsProps {
  onClose?: () => void;
}

export function NotificationSettingsComponent({ onClose }: NotificationSettingsProps) {
  const { t, language } = useLocalization();
  const [settings, setSettings] = useState<NotificationSettings>({
    dailyTaskReminders: true,
    streakReminders: true,
    reminderTime: '09:00',
    streakReminderTime: '20:00',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const currentSettings = notificationService.getSettings();
      setSettings(currentSettings);
    } catch (error) {
      console.error('[NotificationSettings] Failed to load settings:', error);
    }
  };

  const updateSettings = async (newSettings: Partial<NotificationSettings>) => {
    setLoading(true);
    try {
      const updatedSettings = { ...settings, ...newSettings };
      setSettings(updatedSettings);
      await notificationService.updateSettings(newSettings);
    } catch (error) {
      console.error('[NotificationSettings] Failed to update settings:', error);
      Alert.alert(
        t('error'),
        'Failed to update notification settings. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleDailyReminders = () => {
    updateSettings({ dailyTaskReminders: !settings.dailyTaskReminders });
  };

  const toggleStreakReminders = () => {
    updateSettings({ streakReminders: !settings.streakReminders });
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    return `${hours}:${minutes}`;
  };

  const showTimePicker = (type: 'reminder' | 'streak') => {
    // For now, we'll use simple time selection
    // In a real app, you might want to use a proper time picker
    Alert.alert(
      t('selectTime'),
      `${type === 'reminder' ? t('reminderTime') : t('streakReminderTime')}`,
      [
        { text: t('cancel'), style: 'cancel' },
        { 
          text: '09:00', 
          onPress: () => updateSettings({ 
            [type === 'reminder' ? 'reminderTime' : 'streakReminderTime']: '09:00' 
          })
        },
        { 
          text: '12:00', 
          onPress: () => updateSettings({ 
            [type === 'reminder' ? 'reminderTime' : 'streakReminderTime']: '12:00' 
          })
        },
        { 
          text: '18:00', 
          onPress: () => updateSettings({ 
            [type === 'reminder' ? 'reminderTime' : 'streakReminderTime']: '18:00' 
          })
        },
        { 
          text: '20:00', 
          onPress: () => updateSettings({ 
            [type === 'reminder' ? 'reminderTime' : 'streakReminderTime']: '20:00' 
          })
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Bell color={Colors.light.tint} size={24} />
        <Text style={styles.title}>{t('notificationSettings')}</Text>
      </View>

      <View style={styles.section}>
        <TouchableOpacity 
          style={styles.settingItem} 
          onPress={toggleDailyReminders}
          disabled={loading}
        >
          <View style={styles.settingLeft}>
            <Bell color={settings.dailyTaskReminders ? Colors.light.tint : Colors.light.dark} size={20} />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>{t('dailyTaskReminders')}</Text>
              <Text style={styles.settingSubtitle}>
                {settings.dailyTaskReminders 
                  ? `${t('reminderTime')}: ${formatTime(settings.reminderTime)}`
                  : t('disabled')
                }
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggle,
            { backgroundColor: settings.dailyTaskReminders ? Colors.light.tint : '#E5E5E5' }
          ]}>
            <View style={[
              styles.toggleThumb,
              { transform: [{ translateX: settings.dailyTaskReminders ? 20 : 2 }] }
            ]} />
          </View>
        </TouchableOpacity>

        {settings.dailyTaskReminders && (
          <TouchableOpacity 
            style={styles.timeSetting} 
            onPress={() => showTimePicker('reminder')}
            disabled={loading}
          >
            <Clock color={Colors.light.dark} size={16} />
            <Text style={styles.timeText}>
              {t('reminderTime')}: {formatTime(settings.reminderTime)}
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity 
          style={styles.settingItem} 
          onPress={toggleStreakReminders}
          disabled={loading}
        >
          <View style={styles.settingLeft}>
            <Bell color={settings.streakReminders ? Colors.light.tint : Colors.light.dark} size={20} />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>{t('streakReminders')}</Text>
              <Text style={styles.settingSubtitle}>
                {settings.streakReminders 
                  ? `${t('streakReminderTime')}: ${formatTime(settings.streakReminderTime)}`
                  : t('disabled')
                }
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggle,
            { backgroundColor: settings.streakReminders ? Colors.light.tint : '#E5E5E5' }
          ]}>
            <View style={[
              styles.toggleThumb,
              { transform: [{ translateX: settings.streakReminders ? 20 : 2 }] }
            ]} />
          </View>
        </TouchableOpacity>

        {settings.streakReminders && (
          <TouchableOpacity 
            style={styles.timeSetting} 
            onPress={() => showTimePicker('streak')}
            disabled={loading}
          >
            <Clock color={Colors.light.dark} size={16} />
            <Text style={styles.timeText}>
              {t('streakReminderTime')}: {formatTime(settings.streakReminderTime)}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {t('notificationPermissionMessage')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.dark,
    marginLeft: 12,
  },
  section: {
    marginBottom: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 4,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.dark,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: Colors.light.dark,
    opacity: 0.7,
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  timeSetting: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginLeft: 32,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 8,
  },
  timeText: {
    fontSize: 14,
    color: Colors.light.dark,
    marginLeft: 8,
  },
  footer: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  footerText: {
    fontSize: 12,
    color: Colors.light.dark,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 16,
  },
});
