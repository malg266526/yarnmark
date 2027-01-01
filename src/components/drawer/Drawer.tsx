import type { ReactNode } from 'react';
import { isDrawerMounted } from './drawerTransitions';
import { useDrawerPhase } from './useDrawerPhase';
import { Backdrop, OverlayLayout, Panel } from './Drawer.styled';

type DrawerProps = {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export const Drawer = ({ isOpen, title, onClose, children }: DrawerProps) => {
  const phase = useDrawerPhase(isOpen);

  if (!isDrawerMounted(phase)) {
    return null;
  }

  return (
    <OverlayLayout
      isOpen
      contentLabel={title}
      shouldCloseOnOverlayClick={false}
      onRequestClose={onClose}
      ariaHideApp={false}
      style={{
        overlay: {
          backgroundColor: 'transparent',
          zIndex: 10
        }
      }}
    >
      <Backdrop $phase={phase} onClick={onClose} aria-hidden />
      <Panel $phase={phase}>{children}</Panel>
    </OverlayLayout>
  );
};
