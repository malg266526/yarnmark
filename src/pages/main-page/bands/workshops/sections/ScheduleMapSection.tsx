import { useState } from 'react';
import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';
import { Radius, DropShadow } from '@/styles/cards';
import { BackgroundColors, BorderColors, TextColors } from '@/styles/theme';
import { FontSize } from '@/styles/font-size';
import { ScreenSize } from '@/styles/screeen-size';
import { Band } from '@/components/bands/Band';
import { usePhone } from '@/hooks/usePhone';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { ScheduleTable } from './ScheduleTable';
import { WorkshopsRoomMap } from './WorkshopsRoomMap';
import { WeekDay } from '../workshopsData';

type RoomsTab = 'schedule' | 'map';

const ScheduleMapCard = styled.div`
  min-width: 0;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: ${Spacing.lg};
  background: white;
  border-radius: ${Radius.xl};
  box-shadow: ${DropShadow.sm};

  @media (max-width: ${ScreenSize.phone}) {
    padding: ${Spacing.xs};
  }
`;

const TabRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${Spacing.xs};
  padding-bottom: ${Spacing.md};
  border-bottom: 0.5px solid ${BorderColors.subtleGreen};
  margin-bottom: ${Spacing.md};

  @media (max-width: ${ScreenSize.phone}) {
    padding-bottom: ${Spacing.xs};
    margin-bottom: ${Spacing.xs};
  }
`;

const Tab = styled.button<{ $active: boolean }>`
  all: unset;
  box-sizing: border-box;
  cursor: pointer;
  padding: ${Spacing.xs} ${Spacing.md};
  border-radius: ${Radius.xxl};
  font-size: ${FontSize.md};

  @media (max-width: ${ScreenSize.phone}) {
    font-size: ${FontSize.sm};
    padding: ${Spacing.xxs} ${Spacing.xs};
  }
  background: ${({ $active }) => ($active ? BackgroundColors.green.strong : BackgroundColors.green.light)};
  color: ${({ $active }) => ($active ? 'white' : TextColors.secondary)};

  &:focus-visible {
    outline: 2px solid ${BackgroundColors.green.strong};
    outline-offset: 2px;
  }
`;

const TableFrame = styled.div`
  min-width: 0;
  overflow-x: auto;
`;

const DayRow = styled.div`
  display: flex;
  gap: ${Spacing.xs};
  margin-bottom: ${Spacing.md};

  @media (max-width: ${ScreenSize.phone}) {
    margin-bottom: ${Spacing.xs};
  }
`;

type ScheduleMapSectionProps = {
  id?: string;
};

export const ScheduleMapSection = ({ id }: ScheduleMapSectionProps) => {
  const t = useTypedTranslation();
  const isPhone = usePhone();
  const [tab, setTab] = useState<RoomsTab>('map');
  const [day, setDay] = useState<WeekDay>('saturday');

  const card = (
    <ScheduleMapCard>
      <TabRow role="tablist">
        <Tab
          type="button"
          role="tab"
          aria-selected={tab === 'map'}
          $active={tab === 'map'}
          onClick={() => setTab('map')}
        >
          {t('workshops.mapTitle')}
        </Tab>
        <Tab
          type="button"
          role="tab"
          aria-selected={tab === 'schedule'}
          $active={tab === 'schedule'}
          onClick={() => setTab('schedule')}
        >
          {t('workshops.scheduleTitle')}
        </Tab>
      </TabRow>

      {tab === 'schedule' ? (
        <>
          <DayRow role="tablist" aria-label={t('workshops.scheduleTitle')}>
            <Tab
              type="button"
              role="tab"
              aria-selected={day === 'saturday'}
              $active={day === 'saturday'}
              onClick={() => setDay('saturday')}
            >
              {t('workshops.weekdays.saturday')}
            </Tab>
            <Tab
              type="button"
              role="tab"
              aria-selected={day === 'sunday'}
              $active={day === 'sunday'}
              onClick={() => setDay('sunday')}
            >
              {t('workshops.weekdays.sunday')}
            </Tab>
          </DayRow>
          <TableFrame>
            <ScheduleTable weekDay={day} />
          </TableFrame>
        </>
      ) : (
        <WorkshopsRoomMap />
      )}
    </ScheduleMapCard>
  );

  if (isPhone && id) {
    return (
      <Band.Empty id={id} padding="xs" overflow="scroll" color={BackgroundColors.ticketBand}>
        {card}
      </Band.Empty>
    );
  }

  return card;
};
