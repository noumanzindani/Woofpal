import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { usePetStore } from '@/hooks/usePetStore';
import Colors from '@/constants/colors';

export function PetNameHeader() {
  const { currentPet } = usePetStore();

  if (!currentPet) return null;

  return (
    <View style={styles.container} testID="petNameHeader">
      {currentPet.avatarUri && currentPet.avatarUri.trim() !== '' ? (
        <Image source={{ uri: currentPet.avatarUri }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarPlaceholder} />
      )}
      <Text style={styles.petName}>{currentPet.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 1000,
    backgroundColor: Colors.light.lime,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 2,
    borderColor: Colors.light.dark,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.light.dark,
    backgroundColor: '#FFFFFF',
  },
  avatarPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.light.dark,
    backgroundColor: '#FFFFFF',
  },
  petName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.light.dark,
    letterSpacing: 0.2,
  },
});