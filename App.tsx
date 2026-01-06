
import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FULL_DECK } from './constants';
import { TarotCard, CardState, ReadingResponse, SpreadContext } from './types';
import Card from './components/Card';
import Sidebar from './components/Sidebar';
import { getTarotReading } from './services/geminiService';

const SPREAD_REGISTRY: Record<number, SpreadContext[]> = {
  1: [{ name: 'Daily Focus', positions: ['Energy'] }],
  2: [{ name: 'The Choice', positions: ['Path A', 'Path B'] }],
  3: [{ name: 'The Trinity', positions: ['Past', 'Present', 'Future'] }],
  5: [{ name: 'The Pentagram', positions: ['Spirit', 'Water', 'Air', 'Earth', 'Fire'] }]
};

const DEFAULT_SPREAD: SpreadContext = { name: 'Free Form Ritual', positions: [] };

const App: React.FC = () => {
  const [deck, setDeck] = useState<TarotCard[]>([]);
  const [spread, setSpread] = useState<CardState[]>([]);
  const [reading, setReading] = useState<ReadingResponse | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoadingReading, setIsLoadingReading] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [selectedRitual, setSelectedRitual] = useState<SpreadContext>(DEFAULT_SPREAD);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('aether-theme') as 'light' | 'dark' || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    setDeck([...FULL_DECK].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('aether-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const availableRituals = useMemo(() => {
    const count = spread.length;
    return SPREAD_REGISTRY[count] || [DEFAULT_SPREAD];
  }, [spread.length]);

  useEffect(() => {
    if (availableRituals.length > 0) setSelectedRitual(availableRituals[0]);
  }, [availableRituals]);

  const shuffleRemaining = useCallback(async () => {
    if (isShuffling) return;
    setIsShuffling(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setDeck(prev => [...prev].sort(() => Math.random() - 0.5));
    setIsShuffling(false);
  }, [isShuffling]);

  const pullCard = useCallback(() => {
    if (deck.length === 0 || isShuffling) return;
    setDeck(prevDeck => {
      const newDeck = [...prevDeck];
      const card = newDeck.shift();
      if (card) {
        setSpread(prevSpread => {
          if (prevSpread.length >= 12) return prevSpread;
          return [...prevSpread, {
            card,
            isFlipped: false,
            isReversed: Math.random() > 0.7,
            position: { 
              x: (Math.random() - 0.5) * 40, 
              y: (Math.random() - 0.5) * 40, 
              rotate: (Math.random() - 0.5) * 15,
              gridIndex: prevSpread.length
            },
            drawnAt: Date.now()
          }];
        });
      }
      return newDeck;
    });
    setReading(null);
  }, [deck.length, isShuffling]);

  const flipCard = useCallback((index: number) => {
    setSpread(prev => {
      const updated = [...prev];
      if (updated[index]) {
        updated[index] = { ...updated[index], isFlipped: !updated[index].isFlipped };
      }
      return updated;
    });
  }, []);

  const handleInterpret = async () => {
    if (spread.length === 0) return;
    setSpread(prev => prev.map(s => ({ ...s, isFlipped: true })));
    setIsLoadingReading(true);
    setIsSidebarOpen(true);
    const context = selectedRitual.positions.length ? selectedRitual : { name: 'Reading', positions: spread.map((_, i) => `Insight ${i + 1}`) };
    try {
      setReading(await getTarotReading(spread, context));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingReading(false);
    }
  };

  const clearTable = () => {
    setDeck([...FULL_DECK].sort(() => Math.random() - 0.5));
    setSpread([]);
    setReading(null);
    setIsSidebarOpen(false);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center bg-[var(--bg-color)] select-none overflow-hidden transition-colors duration-700">
      
      {/* Discrete Theme Toggle */}
      <button 
        onClick={toggleTheme}
        className="fixed top-8 right-8 z-[200] p-2 opacity-20 hover:opacity-100 transition-all duration-500"
        aria-label="Toggle Theme"
      >
        {theme === 'light' ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        )}
      </button>

      <header className="pt-12 pb-8 flex flex-col items-center pointer-events-none z-[110] w-full">
        <h1 className="font-serif text-3xl tracking-[1em] uppercase opacity-90 mb-4 ml-[1em] text-[var(--text-color)]">Æther</h1>
        <div className="h-[1px] w-12 bg-[var(--text-color)] opacity-10"></div>
      </header>

      <motion.main 
        animate={{ x: isSidebarOpen ? -240 : 0, scale: isSidebarOpen ? 0.88 : 1 }}
        transition={{ type: 'spring', stiffness: 18, damping: 15 }}
        className="flex-1 w-full flex flex-col items-center relative overflow-y-auto overflow-x-hidden pt-4"
      >
        
        {/* Spread Selection Layer */}
        <section className="mb-12 w-full flex flex-col items-center z-[100] h-12">
          <AnimatePresence mode="wait">
            {spread.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex gap-4">
                {availableRituals.map(ritual => (
                  <button key={ritual.name} onClick={() => setSelectedRitual(ritual)} className={`text-[10px] uppercase tracking-[0.5em] px-8 py-3 border rounded-full transition-all duration-700 ${selectedRitual.name === ritual.name ? 'border-[var(--text-color)] text-[var(--text-color)] bg-[var(--card-front)] shadow-xl' : 'border-[var(--text-color)]/10 text-[var(--text-color)]/30 hover:text-[var(--text-color)]'}`}>
                    {ritual.name}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* The Deck Zone */}
        <section className="relative z-[95] h-72 mb-16 flex items-center justify-center">
          <AnimatePresence mode="popLayout">
            {deck.length > 0 ? (
              <div className="relative">
                <div className="absolute top-1 left-1 w-40 h-60 md:w-44 md:h-64 bg-[var(--card-front)] border border-[var(--border-color)] rounded-sm opacity-40"></div>
                <Card isFlipped={false} isDrawn={false} isShuffling={isShuffling} onClick={pullCard} className="shadow-2xl" />
              </div>
            ) : (
              <div className="opacity-10 font-serif italic tracking-[0.5em] text-4xl text-[var(--text-color)]">Finito</div>
            )}
          </AnimatePresence>
        </section>

        {/* The Table Grid */}
        <section className="w-full max-w-7xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-12 gap-y-32 pb-96 px-12 justify-items-center items-start z-[105] relative">
          <AnimatePresence initial={false}>
            {spread.map((state, i) => (
              <div key={`${state.card.id}-${state.drawnAt}`} className="flex flex-col items-center">
                <Card 
                  card={state.card}
                  isFlipped={state.isFlipped}
                  isReversed={state.isReversed}
                  isDrawn={true}
                  offset={state.position}
                  onClick={() => flipCard(i)}
                />
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} className="mt-12 text-center pointer-events-none">
                  <span className="text-[9px] uppercase tracking-[0.8em] font-bold block text-[var(--text-color)]">{selectedRitual.positions[i] || `Insight ${i + 1}`}</span>
                  <div className="w-8 h-[1px] bg-[var(--text-color)] opacity-20 mx-auto mt-4"></div>
                </motion.div>
              </div>
            ))}
          </AnimatePresence>
        </section>
      </motion.main>

      {/* Persistence Controls */}
      <footer className="fixed bottom-0 left-0 right-0 h-36 flex items-center justify-center border-t border-[var(--border-color)] bg-[var(--bg-color)]/95 backdrop-blur-3xl z-[200]">
        <div className="flex items-center space-x-24 md:space-x-40">
          <button onClick={shuffleRemaining} disabled={isShuffling} className={`flex flex-col items-center gap-4 group ${isShuffling ? 'opacity-20' : ''}`}>
            <span className="text-[10px] uppercase tracking-[0.6em] opacity-30 group-hover:opacity-100 transition-opacity text-[var(--text-color)]">Shuffle</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--text-color)] opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
          </button>

          <AnimatePresence>
            {spread.length > 0 && (
              <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={handleInterpret} disabled={isLoadingReading} className="px-20 py-5 bg-[var(--card-front)] border border-[var(--text-color)]/10 shadow-2xl rounded-sm group transition-all duration-300 hover:shadow-[var(--accent-color)]/10">
                <span className="text-[12px] uppercase tracking-[1em] font-bold opacity-60 group-hover:opacity-100 text-[var(--text-color)]">
                  {isLoadingReading ? 'Seeking...' : 'Interpret'}
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          <button onClick={clearTable} className="flex flex-col items-center gap-4 group">
            <span className="text-[10px] uppercase tracking-[0.6em] opacity-30 group-hover:opacity-100 transition-opacity text-[var(--text-color)]">Reset</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--text-color)] opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
          </button>
        </div>
      </footer>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} reading={reading} drawnCards={spread.map(s => s.card)} isLoading={isLoadingReading} />
    </div>
  );
};

export default App;
