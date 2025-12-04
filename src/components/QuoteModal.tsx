import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  quote: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, quote }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed z-50 w-full max-w-md bg-christmas-cream border-4 border-christmas-gold rounded-2xl p-8 shadow-2xl text-center m-4"
            // Removed manual top/left positioning to rely on parent flex centering
          >
            {/* Centering hack for fixed motion div */}
            <div className="absolute top-2 right-2">
              <button 
                onClick={onClose}
                className="p-2 text-christmas-red hover:bg-christmas-red/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="mb-6 flex justify-center">
              <div className="bg-christmas-red/10 p-4 rounded-full">
                <Heart className="w-12 h-12 text-christmas-red fill-christmas-red animate-pulse" />
              </div>
            </div>

            <h3 className="font-christmas text-3xl text-christmas-green mb-4 font-bold">
              Message du Bonheur
            </h3>
            
            <p className="font-sans text-xl text-christmas-dark leading-relaxed italic">
              "{quote}"
            </p>

            <div className="mt-8">
              <button
                onClick={onClose}
                className="bg-christmas-red text-white px-6 py-2 rounded-full font-bold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Merci !
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
