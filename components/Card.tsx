
import React from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { TarotCard } from '../types';

interface CardProps {
  card?: TarotCard;
  isFlipped: boolean;
  isReversed?: boolean;
  isDrawn: boolean;
  isShuffling?: boolean;
  onClick?: () => void;
  className?: string;
  delay?: number;
  offset?: { x: number; y: number; rotate: number };
}

const Card: React.FC<CardProps> = ({ 
  card, 
  isFlipped, 
  isReversed = false,
  isDrawn, 
  isShuffling = false,
  onClick, 
  className,
  delay = 0,
  offset = { x: 0, y: 0, rotate: 0 }
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { stiffness: 150, damping: 25 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const tiltX = useTransform(springY, [-100, 100], [10, -10]);
  const tiltY = useTransform(springX, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isShuffling) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      className={`relative w-40 h-60 md:w-44 md:h-64 transition-all duration-700 ${className}`}
      initial={isDrawn ? { 
        opacity: 0, 
        scale: 0.8,
        y: 100,
        x: offset.x,
        rotate: offset.rotate 
      } : false}
      animate={isDrawn ? { 
        opacity: 1, 
        scale: 1,
        y: offset.y,
        x: offset.x,
        rotate: offset.rotate,
        transition: { type: 'spring', stiffness: 40, damping: 15, delay }
      } : (isShuffling ? {
        rotate: [offset.rotate, offset.rotate - 10, offset.rotate + 10, offset.rotate],
        x: [0, -20, 20, 0],
        scale: [1, 1.05, 0.95, 1],
        transition: { repeat: Infinity, duration: 0.5, ease: "easeInOut" }
      } : { rotate: offset.rotate })}
    >
      <button
        type="button"
        className="w-full h-full cursor-pointer outline-none border-none bg-transparent p-0 block"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (onClick) onClick();
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="w-full h-full relative preserve-3d"
          style={{ 
            perspective: 1200,
            rotateX: !isShuffling ? tiltX : 0, 
            rotateY: !isShuffling ? tiltY : 0 
          }}
          whileHover={!isFlipped && !isShuffling ? { scale: 1.03, y: -10 } : {}}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="w-full h-full relative preserve-3d"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* FACE: BACK */}
            <div 
              className="absolute inset-0 w-full h-full bg-[var(--card-back)] flex items-center justify-center p-4 border border-[var(--border-color)] rounded-sm shadow-lg overflow-hidden backface-hidden"
              style={{ transform: 'translateZ(1px)' }}
            >
              <div className="w-full h-full border border-[var(--border-color)] flex items-center justify-center relative pointer-events-none opacity-40">
                 <div className="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center">
                   <div className="w-2 h-2 rounded-full bg-[var(--text-color)] opacity-40"></div>
                 </div>
                 <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[var(--border-color)]"></div>
                 <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[var(--border-color)]"></div>
              </div>
            </div>

            {/* FACE: FRONT */}
            <div 
              className="absolute inset-0 w-full h-full bg-[var(--card-front)] p-3 flex flex-col items-center justify-between border border-[var(--border-color)] rounded-sm shadow-2xl backface-hidden"
              style={{ 
                transform: 'rotateY(180deg) translateZ(1px)' 
              }}
            >
              <div className={`w-full h-full border border-[var(--border-color)]/20 flex flex-col p-2 bg-[var(--card-front)] ${isReversed ? 'rotate-180' : ''}`}>
                 <div className="flex-1 overflow-hidden relative grayscale opacity-90 mix-blend-multiply pointer-events-none">
                   {card?.imagePlaceholder ? (
                     <img 
                       src={card.imagePlaceholder} 
                       alt={card.name} 
                       className="w-full h-full object-cover dark:opacity-70"
                       draggable={false}
                     />
                   ) : (
                     <div className="w-full h-full bg-[var(--bg-color)] flex items-center justify-center italic opacity-20">Art</div>
                   )}
                 </div>
                 <div className="pt-3 pb-1 text-center pointer-events-none">
                   <span className="font-serif italic text-[8px] uppercase tracking-[0.3em] text-[var(--accent-color)] block mb-1">
                     {card?.arcana} {isReversed ? '• Shadow' : '• Light'}
                   </span>
                   <h3 className="font-serif text-[10px] md:text-[11px] tracking-[0.2em] text-[var(--text-color)] uppercase leading-tight px-1 font-bold">
                     {card?.name}
                   </h3>
                 </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </button>
    </motion.div>
  );
};

export default Card;
