import { useState, useEffect, useCallback, useMemo } from 'react';
import { Platform } from 'react-native';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePetStore } from '@/hooks/usePetStore';

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  date: Date;
  time: Date;
  type: 'custom' | 'vaccination' | 'vet' | 'grooming' | 'medicine' | 'training' | 'walk' | 'party';
  notificationsEnabled: boolean;
  petId: string;
  petName?: string;
}

export interface CalendarSettings {
  notificationsEnabled: boolean;
  defaultReminders: number[];
}

const EVENT_TEMPLATES = {
  custom: {
    title: 'Custom Event',
    description: 'Custom event for your pet',
  },
  vaccination: {
    title: 'Vaccination Appointment',
    description: 'Time for your pet\'s vaccination',
  },
  vet: {
    title: 'Vet Visit',
    description: 'Veterinary appointment',
  },
  grooming: {
    title: 'Grooming Session',
    description: 'Pet grooming appointment',
  },
  medicine: {
    title: 'Give Medicine',
    description: 'Time to give medicine to your pet',
  },
  training: {
    title: 'Training Time',
    description: 'Training session with your pet',
  },
  walk: {
    title: 'Go for a Walk',
    description: 'Time for a walk with your pet',
  },
  party: {
    title: 'Dog Party',
    description: 'Fun party time with your pet',
  },
};

const STORAGE_KEYS = (petId: string | null) => ({
  EVENTS: `calendar_events_${petId ?? 'global'}`,
  SETTINGS: `calendar_settings_${petId ?? 'global'}`,
});

const DEFAULT_SETTINGS: CalendarSettings = {
  notificationsEnabled: false,
  defaultReminders: [8, 2],
};

export const [CalendarProvider, useCalendar] = createContextHook(() => {
  const { currentPetId, pets } = usePetStore();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [settings, setSettings] = useState<CalendarSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadData(currentPetId);
  }, [currentPetId]);

  const loadData = useCallback(async (petId: string | null) => {
    try {
      const keys = STORAGE_KEYS(petId);
      const [eventsData, settingsData] = await Promise.all([
        AsyncStorage.getItem(keys.EVENTS),
        AsyncStorage.getItem(keys.SETTINGS),
      ]);

      if (eventsData) {
        const parsedEvents = JSON.parse(eventsData).map((event: any) => ({
          ...event,
          date: new Date(event.date),
          time: new Date(event.time),
        } as CalendarEvent));
        setEvents(parsedEvents);
      }

      if (settingsData) {
        setSettings(JSON.parse(settingsData));
      }
    } catch (error) {
      console.error('Error loading calendar data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveEvents = useCallback(async (newEvents: CalendarEvent[]) => {
    if (!Array.isArray(newEvents)) return;
    try {
      const keys = STORAGE_KEYS(currentPetId ?? null);
      await AsyncStorage.setItem(keys.EVENTS, JSON.stringify(newEvents));
      setEvents(newEvents);
    } catch (error) {
      console.error('Error saving events:', error);
    }
  }, [currentPetId]);

  const saveEventsForPet = useCallback(async (petId: string, newEvents: CalendarEvent[]) => {
    if (!Array.isArray(newEvents)) return;
    try {
      const keys = STORAGE_KEYS(petId ?? null);
      await AsyncStorage.setItem(keys.EVENTS, JSON.stringify(newEvents));
      if (petId === (currentPetId ?? null)) {
        setEvents(newEvents);
      }
    } catch (error) {
      console.error('Error saving events for pet:', error);
    }
  }, [currentPetId]);

  const saveSettings = useCallback(async (newSettings: CalendarSettings) => {
    if (!newSettings || typeof newSettings !== 'object') return;
    try {
      const keys = STORAGE_KEYS(currentPetId ?? null);
      await AsyncStorage.setItem(keys.SETTINGS, JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }, [currentPetId]);

  const addEvent = useCallback(async (eventData: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: Date.now().toString(),
    };

    const updatedEvents = [...events, newEvent];
    await saveEvents(updatedEvents);
  }, [events, saveEvents]);

  const addEventForPet = useCallback(async (petId: string, eventData: Omit<CalendarEvent, 'id'>) => {
    try {
      const keys = STORAGE_KEYS(petId ?? null);
      const existingRaw = await AsyncStorage.getItem(keys.EVENTS);
      const existing: CalendarEvent[] = existingRaw ? JSON.parse(existingRaw).map((e: any) => ({ ...e, date: new Date(e.date), time: new Date(e.time) } as CalendarEvent)) : [];
      const newEvent: CalendarEvent = { ...eventData, id: Date.now().toString() };
      const updated = [...existing, newEvent];
      await saveEventsForPet(petId, updated);
    } catch (error) {
      console.error('Error adding event for pet:', error);
    }
  }, [saveEventsForPet]);

  const updateEvent = useCallback(async (eventId: string, updates: Partial<CalendarEvent>) => {
    if (!eventId?.trim()) return;
    
    const eventIndex = events.findIndex(e => e.id === eventId);
    if (eventIndex === -1) return;

    const updatedEvents = [...events];
    updatedEvents[eventIndex] = { ...updatedEvents[eventIndex], ...updates };
    await saveEvents(updatedEvents);
  }, [events, saveEvents]);

  const deleteEvent = useCallback(async (eventId: string) => {
    if (!eventId?.trim()) return;
    
    const updatedEvents = events.filter(e => e.id !== eventId);
    await saveEvents(updatedEvents);
  }, [events, saveEvents]);

  const deleteEventForPet = useCallback(async (petId: string, eventId: string) => {
    if (!eventId?.trim()) return;
    try {
      const keys = STORAGE_KEYS(petId ?? null);
      const existingRaw = await AsyncStorage.getItem(keys.EVENTS);
      const existing: CalendarEvent[] = existingRaw ? JSON.parse(existingRaw).map((e: any) => ({ ...e, date: new Date(e.date), time: new Date(e.time) } as CalendarEvent)) : [];
      const updated = existing.filter(e => e.id !== eventId);
      await saveEventsForPet(petId, updated);
    } catch (error) {
      console.error('Error deleting event for pet:', error);
    }
  }, [saveEventsForPet]);

  const updateSettings = useCallback(async (newSettings: Partial<CalendarSettings>) => {
    if (!newSettings || typeof newSettings !== 'object') return;
    
    const updatedSettings = { ...settings, ...newSettings };
    await saveSettings(updatedSettings);
  }, [settings, saveSettings]);

  const getEventTemplate = useCallback((type: CalendarEvent['type']) => {
    return EVENT_TEMPLATES[type];
  }, []);

  const getEventsForDate = useCallback((date: Date) => {
    const targetDate = date.toDateString();
    return events.filter(event => event.date.toDateString() === targetDate);
  }, [events]);

  const getUpcomingEvents = useCallback((days: number = 7) => {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    
    return events
      .filter(event => {
        const eventDateTime = new Date(event.date);
        eventDateTime.setHours(event.time.getHours(), event.time.getMinutes());
        return eventDateTime >= now && eventDateTime <= futureDate;
      })
      .sort((a, b) => {
        const aDateTime = new Date(a.date);
        aDateTime.setHours(a.time.getHours(), a.time.getMinutes());
        const bDateTime = new Date(b.date);
        bDateTime.setHours(b.time.getHours(), b.time.getMinutes());
        return aDateTime.getTime() - bDateTime.getTime();
      });
  }, [events]);

  const getAllUpcomingEvents = useCallback(async (days: number = 7) => {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    try {
      const allPromises = pets.map(async (p) => {
        const keys = STORAGE_KEYS(p.id);
        const raw = await AsyncStorage.getItem(keys.EVENTS);
        const list: CalendarEvent[] = raw ? JSON.parse(raw).map((e: any) => ({ ...e, date: new Date(e.date), time: new Date(e.time) } as CalendarEvent)) : [];
        return list.map(ev => ({ ...ev, petId: ev.petId ?? p.id, petName: ev.petName ?? p.name } as CalendarEvent));
      });
      const all = (await Promise.all(allPromises)).flat();
      return all
        .filter(event => {
          const eventDateTime = new Date(event.date);
          eventDateTime.setHours(event.time.getHours(), event.time.getMinutes());
          return eventDateTime >= now && eventDateTime <= futureDate;
        })
        .sort((a, b) => {
          const aDateTime = new Date(a.date);
          aDateTime.setHours(a.time.getHours(), a.time.getMinutes());
          const bDateTime = new Date(b.date);
          bDateTime.setHours(b.time.getHours(), b.time.getMinutes());
          return aDateTime.getTime() - bDateTime.getTime();
        });
    } catch (e) {
      console.error('Error aggregating upcoming events:', e);
      return [] as CalendarEvent[];
    }
  }, [pets]);

  return useMemo(() => ({
    events,
    settings,
    loading,
    addEvent,
    addEventForPet,
    updateEvent,
    deleteEvent,
    deleteEventForPet,
    updateSettings,
    getEventTemplate,
    getEventsForDate,
    getUpcomingEvents,
    getAllUpcomingEvents,
  }), [events, settings, loading, addEvent, addEventForPet, updateEvent, deleteEvent, deleteEventForPet, updateSettings, getEventTemplate, getEventsForDate, getUpcomingEvents, getAllUpcomingEvents]);
});