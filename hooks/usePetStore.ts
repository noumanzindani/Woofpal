import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Pet, PetPhoto, CalendarEvent } from '@/types/pet';

const PETS_KEY = 'pets_data';
const CURRENT_PET_KEY = 'current_pet_id';

export const [PetStoreProvider, usePetStore] = createContextHook(() => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [currentPetId, setCurrentPetId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPets();
  }, []);

  const loadPets = async () => {
    try {
      const [petsData, currentId] = await Promise.all([
        AsyncStorage.getItem(PETS_KEY),
        AsyncStorage.getItem(CURRENT_PET_KEY),
      ]);

      if (petsData) {
        const parsedPets = JSON.parse(petsData);
        setPets(parsedPets);
        
        if (currentId && parsedPets.find((p: Pet) => p.id === currentId)) {
          setCurrentPetId(currentId);
        } else if (parsedPets.length > 0) {
          setCurrentPetId(parsedPets[0].id);
        }
      }
    } catch (error) {
      console.log('Error loading pets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const savePets = async (newPets: Pet[]) => {
    try {
      await AsyncStorage.setItem(PETS_KEY, JSON.stringify(newPets));
      setPets(newPets);
    } catch (error) {
      console.log('Error saving pets:', error);
    }
  };

  const addPet = async (name: string) => {
    if (pets.length >= 4) return false;

    const newPet: Pet = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString(),
      avatarUri: null,
      journeyProgress: {
        currentLevel: 1,
        completedCheckpoints: [],
      },
      dailyTasks: {
        date: new Date().toDateString(),
        walk: false,
        commands: false,
        water: false,
        food: false,
      },
      photos: [],
    };

    const newPets = [...pets, newPet];
    await savePets(newPets);
    
    if (!currentPetId) {
      setCurrentPet(newPet.id);
    }
    
    return true;
  };

  const setCurrentPet = async (petId: string) => {
    try {
      if (!petId || currentPetId === petId) {
        return;
      }
      setCurrentPetId(petId);
      await AsyncStorage.setItem(CURRENT_PET_KEY, petId);
    } catch (error) {
      console.log('Error setting current pet:', error);
    }
  };

  const updatePetName = async (petId: string, newName: string) => {
    const newPets = pets.map(pet => 
      pet.id === petId ? { ...pet, name: newName } : pet
    );
    await savePets(newPets);
  };

  const updatePetAvatar = async (petId: string, avatarUri: string | null) => {
    const newPets = pets.map(pet => 
      pet.id === petId ? { ...pet, avatarUri } : pet
    );
    await savePets(newPets);
  };

  const deletePet = async (petId: string) => {
    const newPets = pets.filter(pet => pet.id !== petId);
    await savePets(newPets);
    
    if (currentPetId === petId) {
      const newCurrentId = newPets.length > 0 ? newPets[0].id : null;
      setCurrentPetId(newCurrentId);
      if (newCurrentId) {
        await AsyncStorage.setItem(CURRENT_PET_KEY, newCurrentId);
      } else {
        await AsyncStorage.removeItem(CURRENT_PET_KEY);
      }
    }
  };

  const updateDailyTasks = async (tasks: Partial<Pet['dailyTasks']>) => {
    if (!currentPetId) return;

    const newPets = pets.map(pet => {
      if (pet.id === currentPetId) {
        return {
          ...pet,
          dailyTasks: {
            ...pet.dailyTasks,
            ...tasks,
            date: new Date().toDateString(),
          },
        };
      }
      return pet;
    });
    
    await savePets(newPets);
  };

  const addPetPhoto = async (uri: string, notes: string) => {
    if (!currentPetId) return;

    const newPhoto: PetPhoto = {
      id: Date.now().toString(),
      uri,
      notes,
      createdAt: new Date().toISOString(),
    };

    const newPets = pets.map(pet => {
      if (pet.id === currentPetId) {
        return {
          ...pet,
          photos: [...pet.photos, newPhoto],
        };
      }
      return pet;
    });

    await savePets(newPets);
  };

  const updatePetProgress = async (checkpointId: string, completed: boolean) => {
    if (!currentPetId) return;

    const newPets = pets.map(pet => {
      if (pet.id === currentPetId) {
        const completedCheckpoints = completed 
          ? [...pet.journeyProgress.completedCheckpoints, checkpointId]
          : pet.journeyProgress.completedCheckpoints.filter(id => id !== checkpointId);
        
        return {
          ...pet,
          journeyProgress: {
            ...pet.journeyProgress,
            completedCheckpoints,
          },
        };
      }
      return pet;
    });

    await savePets(newPets);
  };

  const currentPet = pets.find(pet => pet.id === currentPetId) || null;

  return {
    pets,
    currentPet,
    currentPetId,
    isLoading,
    addPet,
    setCurrentPet,
    updatePetName,
    deletePet,
    updateDailyTasks,
    addPetPhoto,
    updatePetAvatar,
    updatePetProgress,
  };
});