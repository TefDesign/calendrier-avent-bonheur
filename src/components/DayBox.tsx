import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Lock, Gift } from 'lucide-react';
import clsx from 'clsx';

interface DayBoxProps {
  day: number;
  isOpen: boolean;
  isLocked: boolean;
  onOpen: (day: number) => void;
}

export const DayBox: React.FC<DayBoxProps> = ({ day, isOpen, isLocked, onOpen }) => {
  const [isShaking, setIsShaking] = React.useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (isLocked) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      return;
    }

    // Only show confetti if it's the first time opening
    if (!isOpen) {
      // Confetti explosion from the click position
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x, y },
        colors: ['#D42426', '#165B33', '#F8B229', '#F0EAD6'],
        zIndex: 100
      });
    }

    onOpen(day);
  };

  return (
    <motion.div
      whileHover={!isLocked && !isOpen ? { scale: 1.05, rotate: 1 } : {}}
      whileTap={!isLocked && !isOpen ? { scale: 0.95 } : {}}
      className={clsx(
        "relative aspect-square rounded-xl flex items-center justify-center cursor-pointer transition-all duration-300 shadow-lg border-2",
        {
          "bg-christmas-red border-christmas-gold text-christmas-gold hover:shadow-christmas-gold/50": !isOpen && !isLocked,
          "bg-christmas-green/80 border-christmas-green text-christmas-cream opacity-80 cursor-not-allowed": isLocked,
          "bg-christmas-cream border-christmas-gold text-christmas-red": isOpen,
          "animate-shake": isShaking
        }
      )}
      onClick={handleClick}
    >
      {/* Background Pattern or Texture could go here */}
      
      <div className="flex flex-col items-center">
        <span className="font-christmas text-4xl font-bold drop-shadow-md">
          {day}
        </span>
        {isLocked && <Lock className="w-4 h-4 mt-1 opacity-70" />}
        {isOpen && <Gift className="w-5 h-5 mt-1 text-christmas-red animate-bounce" />}
      </div>

      {/* Ribbon effect for closed boxes */}
      {!isOpen && !isLocked && (
        <>
          <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-christmas-gold/30 -translate-x-1/2 pointer-events-none" />
          <div className="absolute left-0 right-0 top-1/2 h-1 bg-christmas-gold/30 -translate-y-1/2 pointer-events-none" />
        </>
      )}
    </motion.div>
  );
};
