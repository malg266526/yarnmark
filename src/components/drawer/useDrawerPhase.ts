import { useEffect, useState } from 'react';
import { DRAWER_EXIT_MS, nextPhaseAfterExit, nextPhaseForOpenState, type DrawerPhase } from './drawerTransitions';

export const useDrawerPhase = (isOpen: boolean): DrawerPhase => {
  const [phase, setPhase] = useState<DrawerPhase>('closed');

  useEffect(() => {
    setPhase((current) => nextPhaseForOpenState(current, isOpen));
  }, [isOpen]);

  useEffect(() => {
    if (phase !== 'closing') {
      return;
    }
    const timer = setTimeout(() => setPhase(nextPhaseAfterExit), DRAWER_EXIT_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  return phase;
};
