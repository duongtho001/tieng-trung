
export interface Word {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  audioUrl?: string;
  imageUrl?: string;
  mnemonics?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  level: 'HSK1' | 'HSK2' | 'HSK3' | 'Custom';
  words: Word[];
}

export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  wordsLearned: number;
  accuracy: number;
}

export enum GameType {
  FLASHCARD = 'flashcard',
  MATCHING = 'matching',
  LISTENING = 'listening'
}
