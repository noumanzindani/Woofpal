import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Modal,
  Linking,
  Alert,
} from 'react-native';
import { 
  Plus,
  Bell,
  Globe,
  Shield,
  FileText,
  MessageSquare,
  Trash2,
  LogOut,
  Edit3,
  ChevronRight,
  Mail,
  RotateCcw,
  BookOpen,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalization } from '@/hooks/useLocalization';
import { usePetStore } from '@/hooks/usePetStore';
import { useCalendar } from '@/hooks/useCalendarStore';
import { useAuth } from '@/hooks/useAuthStore';
import { router } from 'expo-router';
import Colors from '@/constants/colors';
import { userService } from '@/lib/userService';

export default function SettingsScreen() {
  const { t, language, changeLanguage } = useLocalization();
  const { pets, currentPet, addPet, setCurrentPet, updatePetName, deletePet, updatePetAvatar } = usePetStore();
  const { settings, updateSettings } = useCalendar();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const [showAddPetModal, setShowAddPetModal] = useState(false);
  const [showEditPetModal, setShowEditPetModal] = useState(false);
  const [newPetName, setNewPetName] = useState('');
  const [editPetName, setEditPetName] = useState('');
  const [editingPetId, setEditingPetId] = useState<string | null>(null);

  const handleAddPet = async () => {
    if (newPetName.trim()) {
      const success = await addPet(newPetName.trim());
      if (success) {
        setNewPetName('');
        setShowAddPetModal(false);
      } else {
        console.log('Error: You can only have up to 4 pets');
      }
    }
  };

  const handleEditPet = async () => {
    if (editPetName.trim() && editingPetId) {
      await updatePetName(editingPetId, editPetName.trim());
      setEditPetName('');
      setEditingPetId(null);
      setShowEditPetModal(false);
    }
  };

  const handleDeletePet = (petId: string, petName: string) => {
    Alert.alert(
      'Delete Pet',
      `Are you sure you want to delete ${petName}? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deletePet(petId) }
      ]
    );
  };

  const handleTestSubscription = async () => {
    try {
      console.log('[Settings] Testing subscription status...');
      const status = await userService.getSubscriptionStatus();
      Alert.alert(
        'Subscription Status',
        `Current subscription status: ${status || 'Unknown'}`,
        [{ text: 'OK' }]
      );
    } catch (error) {
      console.error('[Settings] Error testing subscription:', error);
      Alert.alert('Error', 'Failed to check subscription status');
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently removed.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete Account', 
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('[Settings] Deleting user account...');
              
              // Use the user from auth store instead of fetching from database
              if (!user || !user.id) {
                Alert.alert('Error', 'User not found. Please try logging out and logging back in.');
                return;
              }

              console.log('[Settings] Deleting user with ID:', user.id);

              // Delete user from Supabase
              const success = await userService.deleteUser(user.id);
              if (success) {
                console.log('[Settings] User deleted successfully from database');
                
                // Logout and redirect to welcome
                await logout();
                router.replace('/auth/welcome');
                Alert.alert('Account Deleted', 'Your account has been successfully deleted.');
              } else {
                console.log('[Settings] Failed to delete user from database');
                Alert.alert('Error', 'Failed to delete account. Please try again.');
              }
            } catch (error) {
              console.error('[Settings] Error deleting account:', error);
              Alert.alert('Error', 'Failed to delete account. Please try again.');
            }
          }
        }
      ]
    );
  };

  const renderSettingsSection = (title: string, items: React.ReactNode[]) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>
        {React.Children.toArray(items)}
      </View>
    </View>
  );

  const renderSettingsItem = (
    icon: React.ComponentType<any>,
    title: string,
    onPress: () => void,
    showChevron = true,
    color = Colors.light.dark
  ) => {
    const IconComponent = icon;
    return (
      <TouchableOpacity style={styles.settingsItem} onPress={onPress}>
        <View style={styles.settingsItemLeft}>
          <IconComponent color={color} size={20} />
          <Text style={[styles.settingsItemText, { color }]}>{title}</Text>
        </View>
        {showChevron && <ChevronRight color={Colors.light.tabIconDefault} size={20} />}
      </TouchableOpacity>
    );
  };

  const renderPetItem = (pet: typeof pets[0]) => (
    <View key={pet.id} style={styles.petItem}>
      <TouchableOpacity 
        style={[
          styles.petSelector,
          { backgroundColor: currentPet?.id === pet.id ? Colors.light.dark : '#F3F4F6' }
        ]}
        onPress={() => setCurrentPet(pet.id)}
      >
        <View style={styles.petRow}>
          <View style={[styles.avatar, { borderColor: currentPet?.id === pet.id ? '#FFFFFF' : Colors.light.dark }]} />
          <Text style={[
            styles.petName,
            { color: currentPet?.id === pet.id ? '#FFFFFF' : Colors.light.dark }
          ]}>
            {pet.name}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.editButton}
        onPress={() => {
          setEditPetName(pet.name);
          setEditingPetId(pet.id);
          setShowEditPetModal(true);
        }}
      >
        <Edit3 color="#6B7280" size={16} />
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => handleDeletePet(pet.id, pet.name)}
      >
        <Trash2 color="#EF4444" size={16} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('settings')}</Text>
        </View>

        {renderSettingsSection(t('petManagement'), [
          <View key="pets" style={styles.petsContainer}>
            {pets.map(renderPetItem)}
            {pets.length < 4 && (
              <TouchableOpacity 
                style={styles.addPetButton}
                onPress={() => setShowAddPetModal(true)}
              >
                <Plus color={Colors.light.dark} size={20} />
                <Text style={styles.addPetText}>{t('addPet')}</Text>
              </TouchableOpacity>
            )}
          </View>
        ])}

        {renderSettingsSection('App Settings', [
          <View key="language">
            {renderSettingsItem(
              Globe,
              `${t('language')} (${language.toUpperCase()})`,
              () => changeLanguage(language === 'en' ? 'hr' : 'en')
            )}
          </View>,
        ])}

        {/* Notification Settings Section - Temporarily disabled */}
        {/* <View style={styles.notificationSection}>
          <NotificationSettingsComponent />
        </View> */}

        {renderSettingsSection('Legal & Support', [
          <View key="privacy">
            {renderSettingsItem(
              Shield,
              t('privacy'),
              () => Linking.openURL('https://dingirnibiru.com/woofpal-privacy-policy/')
            )}
          </View>,
          <View key="terms">
            {renderSettingsItem(
              FileText,
              t('terms'),
              () => Linking.openURL('https://dingirnibiru.com/woofpal-terms-of-use/')
            )}
          </View>,
          <View key="sourcesReferences">
            {renderSettingsItem(
              BookOpen,
              t('sourcesReferences'),
              () => router.push('/sources-references')
            )}
          </View>,
          <View key="feedback">
            {renderSettingsItem(
              MessageSquare,
              t('feedback'),
              () => {
                Alert.alert(
                  'Send Feedback',
                  'We\'d love to hear from you! Please send your feedback to support@woofpal.com',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Open Email', onPress: () => Linking.openURL('mailto:support@woofpal.com?subject=WoofPal Feedback') }
                  ]
                );
              }
            )}
          </View>,
          <View key="contact">
            {renderSettingsItem(
              Mail,
              'Contact Us',
              () => Linking.openURL('https://dingirnibiru.com/woofpal-contact/')
            )}
          </View>,
        ])}

        {renderSettingsSection('Account', [
          <View key="userInfo" style={styles.userInfoContainer}>
            <Text style={styles.userInfoLabel}>Logged in as:</Text>
            <Text style={styles.userInfoEmail}>{user?.email}</Text>
            {user?.hasActiveSubscription && (
              <View style={styles.subscriptionBadge}>
                <Text style={styles.subscriptionText}>Active Subscription</Text>
              </View>
            )}
          </View>,
          <View key="testSubscription">
            {renderSettingsItem(
              RotateCcw,
              'Test Subscription Status',
              handleTestSubscription
            )}
          </View>,
          <View key="restorePurchases">
            {renderSettingsItem(
              RotateCcw,
              'Restore Purchases',
              () => {
                Alert.alert(
                  'Restore Purchases',
                  'Purchase restoration will be available when premium features are added.',
                  [{ text: 'OK' }]
                );
              }
            )}
          </View>,
          <View key="deleteAccount">
            {renderSettingsItem(
              Trash2,
              'Delete Account',
              handleDeleteAccount,
              true,
              '#EF4444'
            )}
          </View>,
          <View key="logout">
            {renderSettingsItem(
              LogOut,
              t('logout'),
              () => {
                Alert.alert(
                  t('logout'),
                  'Are you sure you want to logout?',
                  [
                    { text: t('cancel'), style: 'cancel' },
                    { 
                      text: t('logout'), 
                      style: 'destructive',
                      onPress: async () => {
                        await logout();
                        router.replace('/auth/welcome');
                      }
                    }
                  ]
                );
              },
              true,
              '#EF4444'
            )}
          </View>,
        ])}
      </ScrollView>

      <Modal
        visible={showAddPetModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAddPetModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t('addPet')}</Text>
            <TextInput
              style={styles.textInput}
              placeholder={t('enterPetName')}
              value={newPetName}
              onChangeText={setNewPetName}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowAddPetModal(false)}
              >
                <Text style={styles.cancelButtonText}>{t('cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleAddPet}
              >
                <Text style={styles.saveButtonText}>{t('save')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showEditPetModal}
        transparent
        animationType="fade"
        onRequestClose={() => {
          setShowEditPetModal(false);
          setEditingPetId(null);
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t('changePetName')}</Text>
            <TextInput
              style={styles.textInput}
              placeholder={t('enterPetName')}
              value={editPetName}
              onChangeText={setEditPetName}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setShowEditPetModal(false);
                  setEditingPetId(null);
                }}
              >
                <Text style={styles.cancelButtonText}>{t('cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleEditPet}
              >
                <Text style={styles.saveButtonText}>{t('save')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  },
  section: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.light.dark,
    marginBottom: 16,
  },
  sectionContent: {
    backgroundColor: '#deddd5',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#003d0c',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#00000010',
  },
  settingsItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingsItemText: {
    fontSize: 16,
    fontWeight: '800',
  },
  petsContainer: {
    padding: 16,
  },
  petItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  petSelector: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  petRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  petName: {
    fontSize: 16,
    fontWeight: '800',
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: '#FFFFFF',
  },
  editButton: {
    padding: 8,
  },
  deleteButton: {
    padding: 8,
  },
  addPetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.light.dark,
    borderStyle: 'dashed',
    gap: 8,
  },
  addPetText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.light.dark,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.light.card,
    borderRadius: 20,
    padding: 24,
    margin: 20,
    minWidth: 300,
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.light.dark,
    marginBottom: 16,
    textAlign: 'center',
  },
  textInput: {
    borderWidth: 2,
    borderColor: Colors.light.border,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
  },
  saveButton: {
    backgroundColor: Colors.light.dark,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#6B7280',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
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
  userInfoContainer: {
    padding: 16,
    gap: 8,
  },
  userInfoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  userInfoEmail: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.light.dark,
  },
  subscriptionBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 4,
  },
  subscriptionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  notificationSection: {
    marginVertical: 16,
  },
});