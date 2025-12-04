import { useState, useEffect } from 'react';

export const useAdventCalendar = () => {
  const [openedDays, setOpenedDays] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('advent-calendar-opened');
    if (saved) {
      setOpenedDays(JSON.parse(saved));
    }
  }, []);

  const openDay = (day: number) => {
    if (!openedDays.includes(day)) {
      const newOpened = [...openedDays, day];
      setOpenedDays(newOpened);
      localStorage.setItem('advent-calendar-opened', JSON.stringify(newOpened));
    }
  };

  const isDayOpen = (day: number) => openedDays.includes(day);

  const canOpenDay = (day: number) => {
    const today = new Date();
    
    // Si on est en décembre, on ouvre les jours passés et le jour même
    if (today.getMonth() === 11) {
      return day <= today.getDate();
    }
    
    // Optionnel : Si on est après décembre (ex: Janvier), on pourrait tout ouvrir.
    // Pour l'instant, on reste strict sur décembre.
    return false; 
  };

  return { openedDays, openDay, isDayOpen, canOpenDay };
};
