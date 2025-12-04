import { useState } from 'react';
import { DayBox } from './components/DayBox';
import { QuoteModal } from './components/QuoteModal';
import { useAdventCalendar } from './hooks/useAdventCalendar';
import { quotes } from './data/quotes';
import { Sparkles } from 'lucide-react';

function App() {
  const { isDayOpen, canOpenDay, openDay } = useAdventCalendar();
  const [selectedQuote, setSelectedQuote] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenDay = (day: number) => {
    openDay(day);
    const quote = quotes.find(q => q.day === day)?.text || "Bonne journée !";
    setSelectedQuote(quote);
    // Delay modal slightly for confetti to pop
    setTimeout(() => setIsModalOpen(true), 600);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedQuote(null);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Snowfall effect (simple CSS based or just atmospheric) */}
      <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

      <header className="mb-8 md:mb-12 text-center relative z-10">
        <div className="inline-block p-3 rounded-full bg-white/10 backdrop-blur-sm mb-4 border border-white/20 shadow-glow animate-pulse">
          <Sparkles className="w-8 h-8 text-christmas-gold" />
        </div>
        <h1 className="font-christmas text-5xl md:text-7xl text-christmas-cream drop-shadow-lg mb-2">
          Calendrier de l'Avent
        </h1>
        <h2 className="font-sans text-xl md:text-2xl text-christmas-gold font-light tracking-widest uppercase">
          Du Bonheur
        </h2>
      </header>

      <main className="w-full max-w-5xl relative z-10">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-6 p-6 glass-panel rounded-3xl">
          {Array.from({ length: 24 }, (_, i) => i + 1).map((day) => (
            <DayBox
              key={day}
              day={day}
              isOpen={isDayOpen(day)}
              isLocked={!canOpenDay(day) && !isDayOpen(day)}
              onOpen={handleOpenDay}
            />
          ))}
        </div>
      </main>

      <footer className="mt-12 text-christmas-cream/60 font-sans text-sm relative z-10">
        <p>Fait avec ❤️ et du Vibecoding pour Noël</p>
      </footer>

      <QuoteModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        quote={selectedQuote || ""}
      />
    </div>
  );
}

export default App;
