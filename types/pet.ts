export interface Pet {
  id: string;
  name: string;
  createdAt: string;
  avatarUri: string | null;
  journeyProgress: {
    currentLevel: number;
    completedCheckpoints: string[];
  };
  dailyTasks: {
    date: string;
    walk: boolean;
    commands: boolean;
    water: boolean;
    food: boolean;
  };
  photos: PetPhoto[];
}

export interface PetPhoto {
  id: string;
  uri: string;
  notes: string;
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: EventType;
  date: string;
  time: string;
  notes?: string;
}

export type EventType = 
  | 'vaccination'
  | 'vetVisit'
  | 'grooming'
  | 'medicine'
  | 'trainingTime'
  | 'walkTime'
  | 'dogParty'
  | 'custom';