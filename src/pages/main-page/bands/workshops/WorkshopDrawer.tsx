import { Typography } from '@/components/Typography';
import { Picture } from '@/components/Picture';
import { Icon } from '@/components/Icon';
import { CtaButton } from '@/components/Button';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Drawer } from '@/components/drawer/Drawer';
import closeStrokeIcon from '@/assets/figmaIcons/close_stroke_icon.svg';
import type { WorkshopsEntry } from './workshopsData';
import { WorkshopDrawerSections } from './WorkshopDrawerSections';
import { CloseX, InfoRow, SheetBody, SheetFoot, SheetHead, WorkshopSectionTitle } from './WorkshopDrawer.styled';

type WorkshopDrawerProps = {
  isOpen: boolean;
  workshop?: WorkshopsEntry;
  close: () => void;
};

export const WorkshopDrawer = ({ isOpen, workshop, close }: WorkshopDrawerProps) => {
  const t = useTypedTranslation();

  if (!workshop) {
    return null;
  }

  const { weekDay, time, room, picture, topicKey, leading, price, ticketUrl, isSoldOut } = workshop;

  return (
    <Drawer isOpen={isOpen} title={t(topicKey)} onClose={close}>
      <SheetHead>
        <CloseX type="button" onClick={close} aria-label={t('workshops.close')}>
          <Icon $size="20px" $zIndex={0} $src={closeStrokeIcon} />
        </CloseX>
        <Typography $size="lg" $weight="bold">
          {time}
        </Typography>
        {weekDay && <Typography $size="sm">{t(`workshops.weekdays.${weekDay}`)}</Typography>}
        <Typography $size="sm">{t(`workshops.room.${room}`)}</Typography>
      </SheetHead>

      <SheetBody>
        <Picture
          picture={{ fallbackUrl: picture.fallback, sources: picture.sources }}
          alt={t(topicKey)}
          width={130}
          height={130}
          style={{ borderRadius: '50%', objectFit: 'cover', alignSelf: 'center' }}
        />
        <Typography $size="lg" style={{ textAlign: 'center' }}>
          {t(topicKey)}
        </Typography>
        <InfoRow>
          <WorkshopSectionTitle $size="md">{t('workshops.instructor')}</WorkshopSectionTitle>
          <Typography $size="md">{leading}</Typography>
        </InfoRow>
        <WorkshopDrawerSections workshop={workshop} />
      </SheetBody>

      <SheetFoot>
        <Typography $size="md">
          {t('workshops.price')}: {price}zł
        </Typography>
        <CtaButton type="button" disabled={isSoldOut} onClick={() => window.open(ticketUrl, '_blank')}>
          {t('workshops.buyTicket')}
        </CtaButton>
      </SheetFoot>
    </Drawer>
  );
};
