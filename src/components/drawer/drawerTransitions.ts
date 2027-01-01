export const DRAWER_ENTER_MS = 320;
export const DRAWER_EXIT_MS = 220;
export const DRAWER_BACKDROP_IN_MS = 180;

export type DrawerPhase = 'closed' | 'enter' | 'closing';

export function nextPhaseForOpenState(current: DrawerPhase, isOpen: boolean): DrawerPhase {
  if (isOpen) {
    return 'enter';
  }
  return current === 'enter' ? 'closing' : current;
}

export function nextPhaseAfterExit(current: DrawerPhase): DrawerPhase {
  return current === 'closing' ? 'closed' : current;
}

export function isDrawerMounted(phase: DrawerPhase): boolean {
  return phase !== 'closed';
}
