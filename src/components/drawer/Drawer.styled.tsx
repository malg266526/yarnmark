import styled, { keyframes } from 'styled-components';
import Modal from 'react-modal';
import { DropShadow } from '@/styles/cards';
import { DRAWER_BACKDROP_IN_MS, DRAWER_ENTER_MS, DRAWER_EXIT_MS, type DrawerPhase } from './drawerTransitions';

const drawerIn = keyframes`
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
`;

const drawerOut = keyframes`
  from { transform: translateX(0); }
  to   { transform: translateX(100%); }
`;

const backdropIn = keyframes`
  from { background-color: rgba(0, 0, 0, 0); }
  to   { background-color: rgba(0, 0, 0, 0.5); }
`;

const backdropOut = keyframes`
  from { background-color: rgba(0, 0, 0, 0.5); }
  to   { background-color: rgba(0, 0, 0, 0); }
`;

export const OverlayLayout = styled(Modal)`
  position: fixed;
  inset: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
  outline: none;
  overflow: hidden;
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
`;

export const Backdrop = styled.div<{ $phase: DrawerPhase }>`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  animation: ${({ $phase }) => ($phase === 'closing' ? backdropOut : backdropIn)}
    ${({ $phase }) => ($phase === 'closing' ? `${DRAWER_EXIT_MS}ms` : `${DRAWER_BACKDROP_IN_MS}ms`)}
    ${({ $phase }) => ($phase === 'closing' ? 'ease-in' : 'ease-out')} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Panel = styled.div<{ $phase: DrawerPhase }>`
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  width: min(480px, 100vw);
  height: 100%;
  display: flex;
  flex-direction: column;
  background: white;
  border: none;
  outline: none;
  overflow: hidden;
  box-shadow: ${DropShadow.panel};
  will-change: transform;
  animation: ${({ $phase }) => ($phase === 'closing' ? drawerOut : drawerIn)}
    ${({ $phase }) =>
      $phase === 'closing'
        ? `${DRAWER_EXIT_MS - 4}ms cubic-bezier(0.4, 0, 1, 1)`
        : `${DRAWER_ENTER_MS - 4}ms cubic-bezier(0.32, 0.72, 0, 1)`}
    both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
