import { useToggle } from '@/hooks/useToggle';
import { useCallback, useState } from 'react';
import type { WorkshopsEntry } from './workshopsData';

export const useWorkshopsDrawer = () => {
  const [isOpen, toggle, close] = useToggle();
  const [currentWorkshop, setCurrentWorkshop] = useState<WorkshopsEntry | undefined>();

  const toggleDrawer = useCallback(
    (workshop: WorkshopsEntry) => {
      if (!isOpen) {
        setCurrentWorkshop(workshop);
      }
      toggle();
    },
    [isOpen, toggle]
  );

  return {
    isOpen,
    currentWorkshop,
    toggleDrawer,
    close
  };
};
