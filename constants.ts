
import { TarotCard } from './types';

export const FULL_DECK: TarotCard[] = [
  { id: '0', name: 'The Fool', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/fool/400/600' },
  { id: '1', name: 'The Magician', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/magician/400/600' },
  { id: '2', name: 'The High Priestess', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/priestess/400/600' },
  { id: '3', name: 'The Empress', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/empress/400/600' },
  { id: '4', name: 'The Emperor', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/emperor/400/600' },
  { id: '5', name: 'The Hierophant', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/hierophant/400/600' },
  { id: '6', name: 'The Lovers', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/lovers/400/600' },
  { id: '7', name: 'The Chariot', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/chariot/400/600' },
  { id: '8', name: 'Strength', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/strength/400/600' },
  { id: '9', name: 'The Hermit', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/hermit/400/600' },
  { id: '10', name: 'Wheel of Fortune', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/wheel/400/600' },
  { id: '11', name: 'Justice', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/justice/400/600' },
  { id: '12', name: 'The Hanged Man', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/hanged/400/600' },
  { id: '13', name: 'Death', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/death/400/600' },
  { id: '14', name: 'Temperance', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/temperance/400/600' },
  { id: '15', name: 'The Devil', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/devil/400/600' },
  { id: '16', name: 'The Tower', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/tower/400/600' },
  { id: '17', name: 'The Star', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/star/400/600' },
  { id: '18', name: 'The Moon', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/moon/400/600' },
  { id: '19', name: 'The Sun', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/sun/400/600' },
  { id: '20', name: 'Judgement', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/judgement/400/600' },
  { id: '21', name: 'The World', arcana: 'Major', imagePlaceholder: 'https://picsum.photos/seed/world/400/600' },
  // Adding a few minors to showcase variety
  { id: '22', name: 'Ace of Swords', suit: 'Swords', arcana: 'Minor', imagePlaceholder: 'https://picsum.photos/seed/aceswords/400/600' },
  { id: '23', name: 'Ten of Cups', suit: 'Cups', arcana: 'Minor', imagePlaceholder: 'https://picsum.photos/seed/tencups/400/600' },
  { id: '24', name: 'Three of Wands', suit: 'Wands', arcana: 'Minor', imagePlaceholder: 'https://picsum.photos/seed/threewands/400/600' },
  { id: '25', name: 'Page of Pentacles', suit: 'Pentacles', arcana: 'Minor', imagePlaceholder: 'https://picsum.photos/seed/pagepents/400/600' },
];

export const COLORS = {
  paper: '#F9F7F2',
  ink: '#1A1A1A',
  bone: '#E5E1D8',
  graphite: '#4A4A4A',
  accent: '#B89F7D', // Gold/Brass accent, used sparingly
};
