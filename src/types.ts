export type AppLayer = 1 | 2 | 3 | 4 | 5;

export interface MemoryItem {
  id: string;
  type: 'laugh' | 'secret' | 'support' | 'crazy' | 'forever';
  title: string;
  tagline: string;
  emoji: string;
  teddyMood: 'laughing' | 'secret' | 'comfort' | 'crazy' | 'loving';
  quote: string;
  story: string;
  accentColor: string;
  badge: string;
  cuteQuote: string;
  unlocked: boolean;
}

export interface WishItem {
  id: string;
  text: string;
  date: string;
  starColor: string;
}

export interface BestieSettings {
  bestieName: string;
  senderName: string;
  bestieNickname: string;
  specialDate: string;
  secretPasscode: string;
}

export interface CertificateData {
  recipientName: string;
  giverName: string;
  awardTitle: string;
  date: string;
  cuteId: string;
}
