
export interface TarotCard {
  id: string;
  name: string;
  suit?: 'Wands' | 'Cups' | 'Swords' | 'Pentacles';
  rank?: string;
  arcana: 'Major' | 'Minor';
  imagePlaceholder: string;
}

export interface CardState {
  card: TarotCard;
  isFlipped: boolean;
  isReversed: boolean;
  position: { 
    x: number; 
    y: number; 
    rotate: number;
    gridIndex: number; 
  };
  drawnAt: number;
}

export interface SpreadContext {
  name: string;
  positions: string[];
}

export interface ReadingResponse {
  summary: string;
  cards: {
    id: string;
    interpretation: string;
    orientation: 'upright' | 'reversed';
    positionName?: string;
  }[];
  advice: string;
}
