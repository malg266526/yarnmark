import styled from 'styled-components';
import { ScreenSize } from '@/styles/screeen-size.ts';
import { RedesignSpacings } from '@/styles/spacings.ts';
import { BackgroundColors, TextColors } from '@/styles/theme.ts';
import { FontSize } from '../../styles/font-size';

export const FooterRoot = styled.div`
  position: relative;
  width: 100%;
  min-height: 300px;
  display: flex;
  flex-direction: column;

  align-items: center;
  overflow: hidden;

  background: ${BackgroundColors.footer};
  word-break: break-all;

  @media (max-width: ${ScreenSize.phone}) {
    min-height: 200px;
  }
`;

export const LeftBackgroundImage = styled.img<{ src: string }>`
  position: absolute;
  left: 0;
  top: 0;
  max-width: 100%;
  height: 100%;
  max-height: 100%;
  opacity: 0.2;
  padding: ${RedesignSpacings.xxl};
  pointer-events: none;
`;

export const TransparentText = styled.h2`
  margin-bottom: 0.5rem;
  font-size: ${FontSize.xxs};
  color: transparent;
`;

export const VanillaLink = styled.a`
  color: ${TextColors.primary};
  text-decoration: none;
`;

export const FooterContacts = styled.div`
  display: flex;
  flex-wrap: wrap-reverse;
  align-items: end;
  justify-content: flex-end;
  gap: ${RedesignSpacings.xl};
  width: 100%;
`;

export const FooterInstagramLink = styled(VanillaLink)`
  flex: 1 1 auto;
  display: flex;
  justify-content: flex-end;
`;
