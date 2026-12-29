import styled from 'styled-components';
import { DropShadow, Radius } from '@/styles/cards';
import { FontSize } from '@/styles/font-size';
import { Spacing } from '@/styles/spacings';
import { BorderColors, Colors, FontFamilies, TextColors } from '@/styles/theme';

export const AdminNewsletterPageStyled = styled.div`
  width: 100%;
`;

export const SubscribersSection = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${Spacing.md};
`;

export const SubscribersMeta = styled.div`
  font-family: ${FontFamilies.primary};
  font-size: ${FontSize.sm};
  color: ${TextColors.secondary};
`;

export const SubscribersList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  border-radius: ${Radius.xl};
  background: ${Colors.white};
  box-shadow: ${DropShadow.card};
  overflow: hidden;
`;

export const SubscriberRow = styled.li`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${Spacing.xs};
  padding: ${Spacing.sm} ${Spacing.md};
  font-family: ${FontFamilies.primary};

  & + & {
    border-top: 1px solid ${BorderColors.subtleGreen};
  }
`;

export const SubscriberEmail = styled.span`
  font-size: ${FontSize.md};
  color: ${TextColors.primary};
  overflow-wrap: anywhere;
`;

export const SubscriberStatus = styled.span`
  font-size: ${FontSize.sm};
  color: ${TextColors.secondary};
`;

export const SubscribersEmpty = styled.div`
  padding: ${Spacing.md};
  border-radius: ${Radius.xl};
  background: ${Colors.white};
  box-shadow: ${DropShadow.card};
  font-family: ${FontFamilies.primary};
`;
