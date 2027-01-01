import React from 'react';
import { HallColors } from '@/styles/theme';
import { Typography } from '@/components/Typography';
import { usePhone } from '@/hooks/usePhone';
import { WorkshopsConfig, WorkshopsEntry, WeekDay } from '../workshopsData';
import { sortByStartTime, filterByWeekDay, getRoomColorKey, groupByRoom } from '../scheduleUtils';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Cell, EmptyCell, Table, TableContainer, Th, WorkshopTitle } from './ScheduleTable.styled';

type ScheduleTableProps = {
  weekDay: WeekDay;
};

export const ScheduleTable = ({ weekDay }: ScheduleTableProps) => {
  const isPhone = usePhone();
  const t = useTypedTranslation();
  const fontSize = isPhone ? 'sm' : 'md';
  const titleFontSize = isPhone ? 'sm' : 'md';
  const leadingFontSize = isPhone ? 'xs' : 'sm';

  const dayWorkshops = sortByStartTime(filterByWeekDay(WorkshopsConfig, weekDay));

  const renderCell = (emptyCellKey: string, workshop?: WorkshopsEntry, color?: keyof typeof HallColors) => {
    if (!workshop) return <EmptyCell key={emptyCellKey} />;

    return (
      <Cell key={workshop.topicKey + workshop.time} $background={color}>
        <Typography $size={leadingFontSize}>{workshop.leading}</Typography>
        <WorkshopTitle $size={titleFontSize} $weight="bold">
          {t(workshop.topicKey)}
        </WorkshopTitle>
        <Typography $size={fontSize}>{workshop.time}</Typography>
      </Cell>
    );
  };

  const renderTable = (workshops: WorkshopsEntry[]) => {
    const roomGroups = groupByRoom(workshops);

    if (roomGroups.length === 0) {
      return null;
    }

    const maxRows = Math.max(...roomGroups.map(({ entries }) => entries.length));

    return (
      <Table $columns={roomGroups.length}>
        {roomGroups.map(({ room }) => (
          <Th key={room}>
            <Typography $size={fontSize} $weight="bold">
              {t(`workshops.room.${room}`)}
            </Typography>
          </Th>
        ))}

        {Array.from({ length: maxRows }).map((_, rowIndex) => (
          <React.Fragment key={rowIndex}>
            {roomGroups.map(({ room, entries }) => {
              const workshop = entries[rowIndex];
              const colorKey = getRoomColorKey(room);
              return renderCell(`empty-${room}-${rowIndex}`, workshop, colorKey);
            })}
          </React.Fragment>
        ))}
      </Table>
    );
  };

  return <TableContainer>{renderTable(dayWorkshops)}</TableContainer>;
};
