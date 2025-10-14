import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GAMES_CONTENT } from '@/constants/gamesContent';
import { COMMANDS_CONTENT } from '@/constants/commandsContent';
import { PROGRAMS_CONTENT } from '@/constants/programsContent';
import { PROBLEMSOLVING_CONTENT } from '@/constants/solveProblemsContent';
import { usePetStore } from '@/hooks/usePetStore';

export type FilterType = 'all' | 'completed' | 'inProgress' | 'favourite';

export interface KnowledgeItem {
  id: string;
  titleKey: string;
  description: string;
  imageUrl: string;
  isCompleted: boolean;
  isFavourite: boolean;
  progress: number; // 0-100
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  steps: LessonStep[];
  isCompleted: boolean;
}

export interface LessonStep {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  isCompleted: boolean;
}

export interface Command extends KnowledgeItem {
  trainingAttempts: TrainingAttempt[];
  requiredSuccessfulAttempts: number;
}

export interface TrainingAttempt {
  id: string;
  date: string;
  rating: number; // 1-5
  duration: number; // in seconds
}

const KNOWLEDGE_KEY = (petId: string | null) => `knowledge_data_${petId ?? 'global'}`;

const INITIAL_PROGRAMS: KnowledgeItem[] = [
  {
    id: 'program-1',
    titleKey: 'removingBadHabits',
    description: 'Learn how to eliminate unwanted behaviors',
    imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'program-2',
    titleKey: 'understandingBodyLanguage',
    description: 'Decode your pet\'s body language signals',
    imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'program-3',
    titleKey: 'homeAlone',
    description: 'Prepare your pet for being home alone',
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'program-4',
    titleKey: 'handSignals',
    description: 'Teach your pet to respond to hand signals',
    imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'program-5',
    titleKey: 'dealingWithTransportation',
    description: 'Make long trips comfortable for your pet',
    imageUrl: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
];

const COMMANDS_IMAGES = [
  require('@/assets/Commands/1.jpg'),
  require('@/assets/Commands/2.jpg'),
  require('@/assets/Commands/3.jpg'),
  require('@/assets/Commands/4.jpg'),
  require('@/assets/Commands/5.jpg'),
  require('@/assets/Commands/6.jpg'),
  require('@/assets/Commands/7.jpg'),
  require('@/assets/Commands/8.jpg'),
  require('@/assets/Commands/9.jpg'),
  require('@/assets/Commands/10.jpg'),
  require('@/assets/Commands/11.jpg'),
  require('@/assets/Commands/12.jpg'),
  require('@/assets/Commands/13.jpg'),
  require('@/assets/Commands/14.jpg'),
  require('@/assets/Commands/15.jpg'),
  require('@/assets/Commands/16.jpg'),
  require('@/assets/Commands/17.jpg'),
  require('@/assets/Commands/18.jpg'),
  require('@/assets/Commands/19.jpg'),
  require('@/assets/Commands/20.jpg'),
  require('@/assets/Commands/21.jpg'),
  require('@/assets/Commands/22.jpg'),
  require('@/assets/Commands/23.jpg'),
  require('@/assets/Commands/24.jpg'),
  require('@/assets/Commands/25.jpg'),
  require('@/assets/Commands/26.jpg'),
  require('@/assets/Commands/27.jpg'),
  require('@/assets/Commands/28.jpg'),
  require('@/assets/Commands/29.jpg'),
  require('@/assets/Commands/30.jpg'),
];

const INITIAL_COMMANDS: Command[] = [
  { id: 'cmd-sit', titleKey: 'sit', description: 'Teach your dog to sit on command', imageUrl: COMMANDS_IMAGES[0] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-stay', titleKey: 'stay', description: 'Train your dog to stay in position', imageUrl: COMMANDS_IMAGES[1] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-come', titleKey: 'come', description: 'Teach your dog to come when called', imageUrl: COMMANDS_IMAGES[2] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-down', titleKey: 'down', description: 'Train your dog to lie down', imageUrl: COMMANDS_IMAGES[3] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-heel', titleKey: 'heel', description: 'Teach your dog to walk beside you', imageUrl: COMMANDS_IMAGES[4] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-leaveit', titleKey: 'leaveIt', description: 'Teach your dog to leave items alone', imageUrl: COMMANDS_IMAGES[5] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-dropit', titleKey: 'dropIt', description: 'Teach your dog to drop items', imageUrl: COMMANDS_IMAGES[6] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-off', titleKey: 'off', description: 'Teach your dog to get off furniture/people', imageUrl: COMMANDS_IMAGES[7] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-wait', titleKey: 'wait', description: 'Teach your dog to wait patiently', imageUrl: COMMANDS_IMAGES[8] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-quiet', titleKey: 'quiet', description: 'Teach your dog to stop barking', imageUrl: COMMANDS_IMAGES[9] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-watchme', titleKey: 'watchMe', description: 'Build focus with eye contact', imageUrl: COMMANDS_IMAGES[10] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-release', titleKey: 'releaseFree', description: 'Release word to end behaviors', imageUrl: COMMANDS_IMAGES[11] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-no', titleKey: 'no', description: 'Interrupt and redirect unwanted behavior', imageUrl: COMMANDS_IMAGES[12] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-takeit', titleKey: 'takeIt', description: 'Permission to take an item', imageUrl: COMMANDS_IMAGES[13] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-findit', titleKey: 'findIt', description: 'Search for treats or toys', imageUrl: COMMANDS_IMAGES[14] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-place', titleKey: 'spotPlace', description: 'Go to mat/bed and relax', imageUrl: COMMANDS_IMAGES[15] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-touch', titleKey: 'touch', description: 'Target nose to hand', imageUrl: COMMANDS_IMAGES[16] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-rollover', titleKey: 'rollOver', description: 'Roll over on cue', imageUrl: COMMANDS_IMAGES[17] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-shake', titleKey: 'pawShake', description: 'Offer paw / shake hands', imageUrl: COMMANDS_IMAGES[18] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-spin', titleKey: 'spin', description: 'Spin in a circle', imageUrl: COMMANDS_IMAGES[19] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-up', titleKey: 'up', description: 'Paws up / jump up (controlled)', imageUrl: COMMANDS_IMAGES[20] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-speak', titleKey: 'speak', description: 'Bark on cue', imageUrl: COMMANDS_IMAGES[21] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-backup', titleKey: 'backUp', description: 'Back up on cue', imageUrl: COMMANDS_IMAGES[22] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-hush', titleKey: 'hush', description: 'Calm down and settle', imageUrl: COMMANDS_IMAGES[23] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-stand', titleKey: 'stand', description: 'Stand for grooming/vet', imageUrl: COMMANDS_IMAGES[24] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-crate', titleKey: 'bedCrate', description: 'Go to bed or crate calmly', imageUrl: COMMANDS_IMAGES[25] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-easy', titleKey: 'easy', description: 'Slow down arousal/movement', imageUrl: COMMANDS_IMAGES[26] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-crawl', titleKey: 'crawl', description: 'Crawl forward low', imageUrl: COMMANDS_IMAGES[27] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-bow', titleKey: 'bow', description: 'Play bow on cue', imageUrl: COMMANDS_IMAGES[28] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
  { id: 'cmd-highfive', titleKey: 'highFive', description: 'Tap your palm with paw', imageUrl: COMMANDS_IMAGES[29] as any, isCompleted: false, isFavourite: false, progress: 0, lessons: [], trainingAttempts: [], requiredSuccessfulAttempts: 3 },
];

const INITIAL_GAMES: KnowledgeItem[] = [
  {
    id: 'game-1',
    titleKey: 'pickTheToy',
    description: 'A fun game to test your dog\'s memory',
    imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'game-2',
    titleKey: 'cupGame',
    description: 'Hide treats under cups and let your dog find them',
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'game-3',
    titleKey: 'findTheTreats',
    description: 'Hide treats around the house for your dog to find',
    imageUrl: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'game-4',
    titleKey: 'chooseTheRightHand',
    description: 'Let your dog guess which hand has the treat',
    imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
];

const INITIAL_SOLVING_PROBLEMS: KnowledgeItem[] = [
  {
    id: 'prog-pulling',
    titleKey: 'stopYourDogFromPulling',
    description: 'Train your dog to walk nicely on a leash',
    imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'prog-chewing',
    titleKey: 'endDestructiveChewing',
    description: 'Stop your dog from chewing furniture and belongings',
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'prog-biteplay',
    titleKey: 'stopYourDogFromBitingWhilePlaying',
    description: 'Teach your dog appropriate play behavior',
    imageUrl: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'prog-barking-constant',
    titleKey: 'stopYourDogFromConstantBarking',
    description: 'Reduce excessive barking behavior',
    imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'prog-no-bark-camp',
    titleKey: 'noBarkTrainingCamp',
    description: 'Intensive training program for chronic barkers',
    imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'prog-humping',
    titleKey: 'stopHumpingBehavior',
    description: 'Address inappropriate mounting behavior',
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
  {
    id: 'prog-potty-spot',
    titleKey: 'goPottyInOnePlace',
    description: 'House train your dog to use designated areas',
    imageUrl: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&h=300&fit=crop',
    isCompleted: false,
    isFavourite: false,
    progress: 0,
    lessons: [],
  },
];

export const [KnowledgeStoreProvider, useKnowledgeStore] = createContextHook(() => {
  const { currentPetId } = usePetStore();
  const [programs, setPrograms] = useState<KnowledgeItem[]>(INITIAL_PROGRAMS);
  const [commands, setCommands] = useState<Command[]>(INITIAL_COMMANDS);
  const [games, setGames] = useState<KnowledgeItem[]>(INITIAL_GAMES);
  const [solvingProblems, setSolvingProblems] = useState<KnowledgeItem[]>(INITIAL_SOLVING_PROBLEMS);
  const [isLoading, setIsLoading] = useState(true);

  const validateAndHydrate = async (parsed: any, petId: string | null) => {
    const validProgramIds = new Set(Object.keys(PROGRAMS_CONTENT));
    const validCommandIds = new Set(Object.keys(COMMANDS_CONTENT));
    const validGameIds = new Set(Object.keys(GAMES_CONTENT));
    const validProblemIds = new Set(Object.keys(PROBLEMSOLVING_CONTENT));

    const incomingPrograms = Array.isArray(parsed?.programs) ? parsed.programs : INITIAL_PROGRAMS;
    const incomingCommands = Array.isArray(parsed?.commands) ? parsed.commands : INITIAL_COMMANDS;
    const incomingGames = Array.isArray(parsed?.games) ? parsed.games : INITIAL_GAMES;
    const incomingSolving = Array.isArray(parsed?.solvingProblems) ? parsed.solvingProblems : INITIAL_SOLVING_PROBLEMS;

    const sanitizedPrograms = incomingPrograms.every((p: any) => typeof p?.id === 'string' && validProgramIds.has(p.id))
      ? incomingPrograms
      : INITIAL_PROGRAMS;

    const sanitizedCommands = incomingCommands.every((c: any) => typeof c?.id === 'string' && validCommandIds.has(c.id))
      ? incomingCommands
      : INITIAL_COMMANDS;

    const sanitizedGames = incomingGames.every((g: any) => typeof g?.id === 'string' && validGameIds.has(g.id))
      ? incomingGames
      : INITIAL_GAMES;

    const sanitizedSolving = incomingSolving.every((p: any) => typeof p?.id === 'string' && validProblemIds.has(p.id))
      ? incomingSolving
      : INITIAL_SOLVING_PROBLEMS;

    setPrograms(sanitizedPrograms);
    setCommands(sanitizedCommands);
    setGames(sanitizedGames);
    setSolvingProblems(sanitizedSolving);

    try {
      await AsyncStorage.setItem(
        KNOWLEDGE_KEY(petId),
        JSON.stringify({
          programs: sanitizedPrograms,
          commands: sanitizedCommands,
          games: sanitizedGames,
          solvingProblems: sanitizedSolving,
        })
      );
    } catch (err) {
      console.log('Error persisting sanitized knowledge data:', err);
    }
  };

  const loadKnowledgeData = useCallback(async (petId: string | null) => {
    setIsLoading(true);
    try {
      const data = await AsyncStorage.getItem(KNOWLEDGE_KEY(petId));
      if (data) {
        try {
          const parsed = JSON.parse(data);
          await validateAndHydrate(parsed, petId);
        } catch (parseError) {
          console.log('JSON parse error, clearing corrupted data:', parseError);
          await AsyncStorage.removeItem(KNOWLEDGE_KEY(petId));
          await validateAndHydrate({}, petId);
        }
      } else {
        await validateAndHydrate({}, petId);
      }
    } catch (error) {
      console.log('Error loading knowledge data:', error);
      try {
        await AsyncStorage.removeItem(KNOWLEDGE_KEY(petId));
      } catch (clearError) {
        console.log('Error clearing corrupted data:', clearError);
      }
      await validateAndHydrate({}, petId);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadKnowledgeData(currentPetId);
  }, [currentPetId, loadKnowledgeData]);

  const saveKnowledgeData = useCallback(async (dataToSave?: {
    programs?: KnowledgeItem[];
    commands?: Command[];
    games?: KnowledgeItem[];
    solvingProblems?: KnowledgeItem[];
  }) => {
    try {
      const data = {
        programs: dataToSave?.programs ?? programs,
        commands: dataToSave?.commands ?? commands,
        games: dataToSave?.games ?? games,
        solvingProblems: dataToSave?.solvingProblems ?? solvingProblems,
      };
      await AsyncStorage.setItem(KNOWLEDGE_KEY(currentPetId ?? null), JSON.stringify(data));
    } catch (error) {
      console.log('Error saving knowledge data:', error);
    }
  }, [programs, commands, games, solvingProblems, currentPetId]);

  const toggleFavourite = useCallback(async (section: 'programs' | 'commands' | 'games' | 'solvingProblems', itemId: string) => {
    const updateSection = (items: any[]) => 
      items.map(item => 
        item.id === itemId ? { ...item, isFavourite: !item.isFavourite } : item
      );

    let updatedData: {
      programs?: KnowledgeItem[];
      commands?: Command[];
      games?: KnowledgeItem[];
      solvingProblems?: KnowledgeItem[];
    } = {};

    switch (section) {
      case 'programs':
        const updatedPrograms = updateSection(programs);
        setPrograms(updatedPrograms);
        updatedData.programs = updatedPrograms;
        break;
      case 'commands':
        const updatedCommands = updateSection(commands);
        setCommands(updatedCommands);
        updatedData.commands = updatedCommands;
        break;
      case 'games':
        const updatedGames = updateSection(games);
        setGames(updatedGames);
        updatedData.games = updatedGames;
        break;
      case 'solvingProblems':
        const updatedSolvingProblems = updateSection(solvingProblems);
        setSolvingProblems(updatedSolvingProblems);
        updatedData.solvingProblems = updatedSolvingProblems;
        break;
    }
    
    // Save immediately with the updated data
    await saveKnowledgeData(updatedData);
  }, [programs, commands, games, solvingProblems, saveKnowledgeData]);

  const markItemCompleted = useCallback(async (section: 'programs' | 'commands' | 'games' | 'solvingProblems', itemId: string) => {
    const updateSection = (items: any[]) => 
      items.map(item => 
        item.id === itemId ? { ...item, isCompleted: true, progress: 100 } : item
      );

    let updatedData: {
      programs?: KnowledgeItem[];
      commands?: Command[];
      games?: KnowledgeItem[];
      solvingProblems?: KnowledgeItem[];
    } = {};

    switch (section) {
      case 'programs':
        const updatedPrograms = updateSection(programs);
        setPrograms(updatedPrograms);
        updatedData.programs = updatedPrograms;
        break;
      case 'commands':
        const updatedCommands = updateSection(commands);
        setCommands(updatedCommands);
        updatedData.commands = updatedCommands;
        break;
      case 'games':
        const updatedGames = updateSection(games);
        setGames(updatedGames);
        updatedData.games = updatedGames;
        break;
      case 'solvingProblems':
        const updatedSolvingProblems = updateSection(solvingProblems);
        setSolvingProblems(updatedSolvingProblems);
        updatedData.solvingProblems = updatedSolvingProblems;
        break;
    }
    
    // Save immediately with the updated data
    await saveKnowledgeData(updatedData);
  }, [programs, commands, games, solvingProblems, saveKnowledgeData]);

  const addTrainingAttempt = useCallback(async (commandId: string, rating: number, duration: number) => {
    const newAttempt: TrainingAttempt = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      rating,
      duration,
    };

    const updatedCommands = commands.map(command => {
      if (command.id === commandId) {
        const updatedAttempts = [...command.trainingAttempts, newAttempt];
        const recentSuccessful = updatedAttempts
          .slice(-command.requiredSuccessfulAttempts)
          .every(attempt => attempt.rating >= 4);
        
        return {
          ...command,
          trainingAttempts: updatedAttempts,
          isCompleted: recentSuccessful,
          progress: recentSuccessful ? 100 : Math.min(95, (updatedAttempts.length / command.requiredSuccessfulAttempts) * 100),
        };
      }
      return command;
    });

    setCommands(updatedCommands);
    await saveKnowledgeData({ commands: updatedCommands });
  }, [commands, saveKnowledgeData]);

  const filterItems = useCallback((items: KnowledgeItem[], filter: FilterType): KnowledgeItem[] => {
    switch (filter) {
      case 'completed':
        return items.filter(item => item.isCompleted);
      case 'inProgress':
        return items.filter(item => item.progress > 0 && !item.isCompleted);
      case 'favourite':
        return items.filter(item => item.isFavourite);
      default:
        return items;
    }
  }, []);

  const getGameContent = useCallback((gameId: string) => {
    return GAMES_CONTENT[gameId] || null;
  }, []);

  const getCommandContent = useCallback((commandId: string) => {
    return COMMANDS_CONTENT[commandId] || null;
  }, []);

  const getProgramContent = useCallback((programId: string) => {
    return PROGRAMS_CONTENT[programId] || null;
  }, []);

  const getProblemSolvingContent = useCallback((problemId: string) => {
    return PROBLEMSOLVING_CONTENT[problemId] || null;
  }, []);

  return useMemo(() => ({
    programs,
    commands,
    games,
    solvingProblems,
    isLoading,
    toggleFavourite,
    markItemCompleted,
    addTrainingAttempt,
    filterItems,
    getGameContent,
    getCommandContent,
    getProgramContent,
    getProblemSolvingContent,
  }), [programs, commands, games, solvingProblems, isLoading, toggleFavourite, markItemCompleted, addTrainingAttempt, filterItems, getGameContent, getCommandContent, getProgramContent, getProblemSolvingContent]);
});