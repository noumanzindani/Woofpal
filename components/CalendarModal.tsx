import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  X, 
  Calendar as CalendarIcon, 
  Clock, 
  Bell,
  Syringe,
  Stethoscope,
  Scissors,
  Pill,
  GraduationCap,
  MapPin,
  PartyPopper,
  Plus,
  Trash2,
  Dog,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCalendar, CalendarEvent } from '@/hooks/useCalendarStore';
import { useLocalization } from '@/hooks/useLocalization';
import Colors from '@/constants/colors';
import { usePetStore } from '@/hooks/usePetStore';

interface CalendarModalProps {
  visible: boolean;
  onClose: () => void;
}

function pad(n: number) { return n.toString().padStart(2, '0'); }
function isSameDay(a: Date, b: Date) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
function isSameTime(a: Date, b: Date) { return a.getHours() === b.getHours() && a.getMinutes() === b.getMinutes(); }
function generateDateOptions(): { key: string; label: string; date: Date }[] {
  const out: { key: string; label: string; date: Date }[] = [];
  const base = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    const label = `${d.toLocaleDateString(undefined, { weekday: 'short' })}, ${d.toLocaleDateString()}`;
    out.push({ key: d.toISOString().slice(0,10), label, date: d });
  }
  return out;
}
function generateTimeOptions(): { key: string; label: string; date: Date }[] {
  const out: { key: string; label: string; date: Date }[] = [];
  const today = new Date();
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 5) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate(), h, m, 0, 0);
      out.push({ key: `${h}-${m}`, label: `${pad(h)}:${pad(m)}`, date: d });
    }
  }
  return out;
}

const EVENT_TYPE_ICONS = {
  custom: Plus,
  vaccination: Syringe,
  vet: Stethoscope,
  grooming: Scissors,
  medicine: Pill,
  training: GraduationCap,
  walk: MapPin,
  party: PartyPopper,
};

const EVENT_TYPE_COLORS = {
  custom: '#6B7280',
  vaccination: '#EF4444',
  vet: '#3B82F6',
  grooming: '#8B5CF6',
  medicine: '#F59E0B',
  training: '#10B981',
  walk: '#06B6D4',
  party: '#EC4899',
};

export function CalendarModal({ visible, onClose }: CalendarModalProps) {
  const { t } = useLocalization();
  const insets = useSafeAreaInsets();
  const { addEventForPet, deleteEventForPet, getEventTemplate, getAllUpcomingEvents } = useCalendar();
  const { pets, currentPetId } = usePetStore();

  const [step, setStep] = useState<'type' | 'details'>('type');
  const [selectedType, setSelectedType] = useState<CalendarEvent['type']>('custom');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<Date>(new Date());
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [showTimePicker, setShowTimePicker] = useState<boolean>(false);
  const [tempDate, setTempDate] = useState<Date>(new Date());
  const [tempTime, setTempTime] = useState<Date>(new Date());
  const [selectedPetId, setSelectedPetId] = useState<string | null>(null);
  const [upcoming, setUpcoming] = useState<CalendarEvent[]>([]);

  const resetForm = useCallback(() => {
    setStep('type');
    setSelectedType('custom');
    setTitle('');
    setDescription('');
    setSelectedDate(new Date());
    setSelectedTime(new Date());
    setNotificationsEnabled(false);
    setLoading(false);
    setSelectedPetId(currentPetId ?? null);
  }, [currentPetId]);

  const handleClose = useCallback(() => {
    resetForm();
    onClose();
  }, [resetForm, onClose]);

  const refreshUpcoming = useCallback(async () => {
    const list = await getAllUpcomingEvents(30);
    setUpcoming(list);
  }, [getAllUpcomingEvents]);

  useEffect(() => {
    if (visible) {
      resetForm();
      refreshUpcoming();
    }
  }, [visible, resetForm, refreshUpcoming]);

  const handleTypeSelect = useCallback((type: CalendarEvent['type']) => {
    setSelectedType(type);
    const template = getEventTemplate(type);
    setTitle(t(type as any) || template.title);
    setDescription(template.description);
    setStep('details');
  }, [getEventTemplate, t]);

  const handleSave = useCallback(async () => {
    if (!title.trim()) {
      Alert.alert(t('error'), t('errorPleaseEnterTitle'));
      return;
    }
    if (!selectedPetId) {
      Alert.alert(t('error'), t('pleaseSelectPet'));
      return;
    }

    const pet = pets.find(p => p.id === selectedPetId);

    setLoading(true);
    try {
      await addEventForPet(selectedPetId, {
        title: title.trim(),
        description: description.trim(),
        date: selectedDate,
        time: selectedTime,
        type: selectedType,
        notificationsEnabled,
        petId: selectedPetId,
        petName: pet?.name ?? undefined,
      });

      await refreshUpcoming();

      Alert.alert(t('success'), t('successEventAdded'), [
        { text: 'OK', onPress: handleClose }
      ]);
    } catch (error) {
      console.error('Error adding event:', error);
      Alert.alert(t('error'), t('errorFailedToAddEvent'));
    } finally {
      setLoading(false);
    }
  }, [title, description, selectedDate, selectedTime, selectedType, notificationsEnabled, selectedPetId, pets, addEventForPet, handleClose, t]);

  const formatDate = useCallback((date: Date) => {
    return date.toLocaleDateString();
  }, []);

  const formatTime = useCallback((time: Date) => {
    return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }, []);

  const renderTypeSelection = () => {
    const eventTypes: CalendarEvent['type'][] = [
      'vaccination', 'vet', 'grooming', 'medicine', 
      'training', 'walk', 'party', 'custom'
    ];

    return (
      <View style={styles.content}>
        <Text style={styles.stepTitle}>{t('chooseEventType')}</Text>
        <Text style={styles.stepSubtitle}>{t('selectEventTypeHint')}</Text>
        
        <ScrollView style={styles.typeGrid} showsVerticalScrollIndicator={false}>
          {eventTypes.map((type) => {
            const IconComponent = EVENT_TYPE_ICONS[type];
            const template = getEventTemplate(type);
            
            return (
              <TouchableOpacity
                key={type}
                style={[
                  styles.typeCard,
                  { backgroundColor: EVENT_TYPE_COLORS[type] }
                ]}
                onPress={() => handleTypeSelect(type)}
                activeOpacity={0.8}
              >
                <View style={styles.typeIconContainer}>
                  <IconComponent color="#FFFFFF" size={32} />
                </View>
                <Text style={styles.typeTitle}>{t(type as any) || template.title}</Text>
                <Text style={styles.typeDescription}>{template.description}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  const renderEventDetails = () => {
    const IconComponent = EVENT_TYPE_ICONS[selectedType];
    
    return (
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setStep('type')}
        >
          <Text style={styles.backButtonText}>{t('backToTypes')}</Text>
        </TouchableOpacity>

        <View style={[styles.selectedTypeHeader, { backgroundColor: EVENT_TYPE_COLORS[selectedType] }]}>
          <IconComponent color="#FFFFFF" size={24} />
          <Text style={styles.selectedTypeTitle}>{getEventTemplate(selectedType).title}</Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.label}>{t('pet')}</Text>
          <ScrollView horizontal style={styles.petPicker} contentContainerStyle={styles.petPickerContent} showsHorizontalScrollIndicator={false}>
            {pets.map(p => {
              const active = selectedPetId === p.id;
              return (
                <TouchableOpacity key={p.id} style={[styles.petChip, active && styles.petChipActive]} onPress={() => setSelectedPetId(p.id)} testID={`pet-chip-${p.id}`}>
                  <Dog size={16} color={active ? '#fff' : Colors.light.dark} />
                  <Text style={[styles.petChipText, active && styles.petChipTextActive]}>{p.name}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.label}>{t('eventTitle')}</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder={t('eventTitle')}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.formSection}>
          <Text style={styles.label}>{t('descriptionOptional')}</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder={t('descriptionOptional')}
            placeholderTextColor="#999"
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.formRow}>
          <View style={styles.formHalf}>
            <Text style={styles.label}>{t('date')}</Text>
            <TouchableOpacity style={styles.dateTimeButton} onPress={() => { setTempDate(selectedDate); setShowDatePicker(true); }}>
              <CalendarIcon color={Colors.light.tint} size={20} />
              <Text style={styles.dateTimeText}>{formatDate(selectedDate)}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formHalf}>
            <Text style={styles.label}>{t('time')}</Text>
            <TouchableOpacity style={styles.dateTimeButton} onPress={() => { setTempTime(selectedTime); setShowTimePicker(true); }}>
              <Clock color={Colors.light.tint} size={20} />
              <Text style={styles.dateTimeText}>{formatTime(selectedTime)}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.formSection}>
          <TouchableOpacity
            style={styles.notificationToggle}
            onPress={() => setNotificationsEnabled(!notificationsEnabled)}
          >
            <View style={styles.notificationInfo}>
              <Bell color={notificationsEnabled ? Colors.light.tint : '#999'} size={20} />
              <View style={styles.notificationText}>
                <Text style={styles.notificationTitle}>{t('enableNotifications')}</Text>
                <Text style={styles.notificationSubtitle}>
                  {t('notificationsHint')}
                </Text>
              </View>
            </View>
            <View style={[
              styles.toggle,
              { backgroundColor: notificationsEnabled ? Colors.light.tint : '#E5E5E5' }
            ]}>
              <View style={[
                styles.toggleThumb,
                { transform: [{ translateX: notificationsEnabled ? 20 : 2 }] }
              ]} />
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.saveButton, loading && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={loading}
          testID="save-event"
        >
          <Text style={styles.saveButtonText}>
            {loading ? t('addingEvent') : t('addedEvent')}
          </Text>
        </TouchableOpacity>

        <View style={styles.divider} />
        <Text style={styles.stepTitle}>{t('upcomingEvents')}</Text>
        <ScrollView style={styles.upcomingList} contentContainerStyle={styles.upcomingListContent}>
          {upcoming.length === 0 ? (
            <Text style={styles.emptyUpcoming}>{t('noUpcomingEvents')}</Text>
          ) : (
            upcoming.map(ev => (
              <View key={ev.id} style={styles.upcomingItem}>
                <View style={styles.upcomingInfo}>
                  <Text style={styles.upcomingTitle}>{ev.title}</Text>
                  <Text style={styles.upcomingMeta}>{formatDate(ev.date)} · {formatTime(ev.time)} · {ev.petName ?? ''}</Text>
                </View>
                <TouchableOpacity accessibilityRole="button" testID={`delete-event-${ev.id}`} onPress={async () => { await deleteEventForPet(ev.petId, ev.id); await refreshUpcoming(); }} style={styles.deleteButton}>
                  <Trash2 size={18} color="#fff" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </ScrollView>
      </ScrollView>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={[Colors.light.background, '#F8F9FA']}
          style={styles.gradient}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <X color={Colors.light.dark} size={24} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{t('addCalendarEvent')}</Text>
            <View style={styles.headerSpacer} />
          </View>

          {/* Content */}
          {step === 'type' ? renderTypeSelection() : renderEventDetails()}

          {(showDatePicker || showTimePicker) && (
            <View style={styles.pickerOverlay}>
              <View style={styles.pickerCard}>
                <View style={styles.pickerHeader}>
                  <TouchableOpacity onPress={() => { setShowDatePicker(false); setShowTimePicker(false); }}>
                    <Text style={styles.pickerCancel}>{t('cancel')}</Text>
                  </TouchableOpacity>
                  <Text style={styles.pickerTitle}>{showDatePicker ? t('selectDate') : t('selectTime')}</Text>
                  <TouchableOpacity onPress={() => {
                    if (showDatePicker) setSelectedDate(tempDate);
                    if (showTimePicker) setSelectedTime(tempTime);
                    setShowDatePicker(false); setShowTimePicker(false);
                  }}>
                    <Text style={styles.pickerSave}>{t('save')}</Text>
                  </TouchableOpacity>
                </View>
                {showDatePicker ? (
                  <ScrollView contentContainerStyle={styles.pickerList} showsVerticalScrollIndicator={false}>
                    {generateDateOptions().map((d) => (
                      <TouchableOpacity key={d.key} style={[styles.pickerItem, isSameDay(tempDate, d.date) && styles.pickerItemActive]} onPress={() => setTempDate(d.date)}>
                        <Text style={[styles.pickerItemText, isSameDay(tempDate, d.date) && styles.pickerItemTextActive]}>{d.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                ) : (
                  <ScrollView contentContainerStyle={styles.pickerList} showsVerticalScrollIndicator={false}>
                    {generateTimeOptions().map((t) => (
                      <TouchableOpacity key={t.key} style={[styles.pickerItem, isSameTime(tempTime, t.date) && styles.pickerItemActive]} onPress={() => setTempTime(t.date)}>
                        <Text style={[styles.pickerItemText, isSameTime(tempTime, t.date) && styles.pickerItemTextActive]}>{t.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )}
              </View>
            </View>
          )}
        </LinearGradient>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.dark,
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.light.dark,
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  typeGrid: {
    flex: 1,
  },
  typeCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  typeIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    textAlign: 'center',
  },
  typeDescription: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  backButtonText: {
    fontSize: 16,
    color: Colors.light.tint,
    fontWeight: '600',
  },
  selectedTypeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    gap: 12,
  },
  selectedTypeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  formSection: {
    marginBottom: 20,
  },
  formRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  formHalf: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.dark,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.light.dark,
    backgroundColor: '#FFFFFF',
  },
  petPicker: { marginTop: 4 },
  petPickerContent: { gap: 8, paddingVertical: 4 },
  petChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  petChipActive: {
    backgroundColor: Colors.light.tint,
    borderColor: Colors.light.tint,
  },
  petChipText: { color: Colors.light.dark, fontWeight: '700' },
  petChipTextActive: { color: '#fff' },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  dateTimeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    padding: 16,
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  dateTimeText: {
    fontSize: 16,
    color: Colors.light.dark,
    fontWeight: '500',
  },
  notificationToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  notificationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.dark,
  },
  notificationSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: Colors.light.tint,
    borderRadius: 50,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 20 },
  upcomingList: { maxHeight: 260 },
  upcomingListContent: { paddingBottom: 40 },
  emptyUpcoming: { color: '#6B7280', fontSize: 14 },
  upcomingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  upcomingInfo: { flex: 1, paddingRight: 12 },
  upcomingTitle: { fontSize: 16, fontWeight: '700', color: Colors.light.dark },
  upcomingMeta: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  deleteButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  pickerOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  pickerCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '70%',
  },
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  pickerCancel: { color: '#6B7280', fontSize: 16, fontWeight: '600' },
  pickerTitle: { color: Colors.light.dark, fontSize: 16, fontWeight: '800' },
  pickerSave: { color: Colors.light.tint, fontSize: 16, fontWeight: '700' },
  pickerList: { padding: 12 },
  pickerItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginBottom: 8,
  },
  pickerItemActive: { backgroundColor: '#F3F4F6', borderColor: Colors.light.tint },
  pickerItemText: { fontSize: 16, color: Colors.light.dark },
  pickerItemTextActive: { color: Colors.light.tint, fontWeight: '800' },
});