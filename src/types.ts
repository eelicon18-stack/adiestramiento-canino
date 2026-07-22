export type AppView = 'landing' | 'questionnaire' | 'payment' | 'my-plan' | 'progress';

export interface DayPlan {
  dayNumber: number;
  title: string;
  focus: string;
  duration: string;
  status: 'completed' | 'in_progress' | 'locked';
  description: string;
  steps: string[];
  tip: string;
  expectedOutcome: string;
}

export interface DogPlan {
  dogName: string;
  dogBreed?: string;
  dogAge?: string;
  mainGoal: string;
  summary: string;
  days: DayPlan[];
  imageUrl?: string;
  createdAt?: string;
}

export interface DogProfile {
  name: string;
  breed: string;
  age: string;
  problem: string;
  photoUrl?: string;
  photoBase64?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
