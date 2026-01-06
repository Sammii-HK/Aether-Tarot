
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReadingResponse, TarotCard } from '../types';

interface SidebarProps {
  reading: ReadingResponse | null;
  drawnCards: TarotCard[];
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ reading, drawnCards, isOpen, onClose, isLoading }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/10 dark:bg-black/60 z-[290] backdrop-blur-[4px]"
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[var(--sidebar-bg)] shadow-[-30px_0_60px_var(--shadow-color)] z-[300] overflow-y-auto px-8 md:px-14 py-20 border-l border-[var(--border-color)]"
          >
            <button 
              onClick={onClose}
              className="absolute top-10 right-10 text-[10px] tracking-[0.4em] uppercase opacity-40 hover:opacity-100 transition-opacity text-[var(--text-color)]"
            >
              Close Ritual
            </button>

            {isLoading ? (
              <div className="h-full flex flex-col justify-center items-center space-y-6 opacity-30">
                <div className="w-10 h-[1px] bg-[var(--text-color)] animate-pulse"></div>
                <span className="text-[10px] uppercase tracking-[0.5em] text-[var(--text-color)]">The cards are speaking...</span>
              </div>
            ) : reading ? (
              <div className="space-y-16">
                <header className="space-y-4">
                  <span className="text-[9px] uppercase tracking-[0.5em] text-[var(--accent-color)] font-bold">The Collective Energy</span>
                  <h2 className="font-serif text-3xl md:text-4xl leading-[1.1] text-[var(--text-color)]">{reading.summary}</h2>
                </header>

                <div className="space-y-12">
                  {reading.cards.map((item, idx) => {
                    const fullCard = drawnCards.find(c => c.id === item.id);
                    return (
                      <section key={idx} className="group">
                        <div className="flex items-baseline justify-between border-b border-[var(--border-color)] pb-3 mb-5">
                          <h4 className="font-serif italic text-xl text-[var(--text-color)]">
                            {fullCard?.name || 'Unknown'}
                          </h4>
                          <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 text-[var(--text-color)]">
                            {item.positionName || 'Insight'}
                          </span>
                        </div>
                        <p className="text-[var(--text-color)] opacity-70 leading-relaxed text-sm md:text-base font-light">
                          {item.interpretation}
                        </p>
                      </section>
                    );
                  })}
                </div>

                <footer className="pt-16 border-t border-[var(--border-color)]">
                   <span className="text-[9px] uppercase tracking-[0.5em] text-[var(--accent-color)] font-bold block mb-6">Parting Guidance</span>
                   <p className="font-serif italic text-2xl leading-relaxed text-[var(--text-color)] opacity-90">
                     &ldquo;{reading.advice}&rdquo;
                   </p>
                </footer>
                
                <div className="h-20"></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center opacity-20 italic font-serif text-lg tracking-widest text-[var(--text-color)]">
                Seek and you shall find.
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
