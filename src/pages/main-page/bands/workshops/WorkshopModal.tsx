import { Typography } from '@/components/Typography';
import styled from 'styled-components';
import { BorderColors, HallColors, TextColors } from '@/styles/theme';
import Modal from 'react-modal';
import { Spacing } from '@/styles/spacings';
import { WorkshopsEntry } from './workshopsData';
import { getRoomColorKey } from './scheduleUtils';
import { Picture } from '@/components/Picture';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Button, CtaButton } from '@/components/Button';
import { Expandable } from '@/components/Expandable';
import closeStrokeIcon from '@/assets/figmaIcons/close_stroke_icon.svg';
import { Icon } from '@/components/Icon';
import { TextToListFormatter } from '@/components/TextToListFormatter';
import { Trans } from 'react-i18next';

const WorkshopModalLayout = styled(Modal)`
  display: flex;
  flex-direction: column;
  width: min(480px, 100vw);
  height: 100vh;
  max-height: 100vh;
  margin: 0;
  padding: 0;
  background: white;
  border: none;
  outline: none;
  overflow: hidden;
`;

const SheetHead = styled.div<{ $colorKey: keyof typeof HallColors }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${Spacing.xxs};
  padding: ${Spacing.xl} ${Spacing.lg} ${Spacing.md};
  background: ${({ $colorKey }) => HallColors[$colorKey]};
  color: white;
`;

const CloseX = styled(Button)`
  position: absolute;
  top: ${Spacing.md};
  right: ${Spacing.md};
  padding: ${Spacing.xs};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid white;
    outline-offset: 2px;
  }
`;

const SheetBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${Spacing.md};
  padding: ${Spacing.lg};
  flex: 1;
  overflow-y: auto;
`;

const SheetFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${Spacing.md};
  padding: ${Spacing.md} ${Spacing.lg} ${Spacing.lg};
  border-top: 0.5px solid ${BorderColors.subtleGreen};
`;

const InfoRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: ${Spacing.xs};
`;

const WorkshopSectionTitle = styled(Typography)`
  color: ${TextColors.secondary};
`;

const WorkshopSections = ({ workshop }: { workshop: WorkshopsEntry }) => {
  const t = useTypedTranslation();

  return (
    <>
      <Expandable title={<WorkshopSectionTitle $size="md">{t('workshops.learnTitle')}</WorkshopSectionTitle>}>
        <Typography $size="sm">
          <TextToListFormatter text={workshop.description ? t(workshop.description) : '-'} />
        </Typography>
      </Expandable>

      {workshop.materials && (
        <Expandable title={<WorkshopSectionTitle $size="md">{t('workshops.materialsTitle')}</WorkshopSectionTitle>}>
          <Typography $size="sm">
            <TextToListFormatter text={t(workshop.materials)} />
          </Typography>
        </Expandable>
      )}

      {workshop.aboutMe && (
        <Expandable title={<WorkshopSectionTitle $size="md">{t('workshops.aboutInstructor')}</WorkshopSectionTitle>}>
          <Typography $size="sm">
            <Trans>{workshop.aboutMe ? t(workshop.aboutMe) : '-'}</Trans>
          </Typography>
        </Expandable>
      )}
    </>
  );
};

type WorkshopModalProps = {
  isOpen: boolean;
  workshop?: WorkshopsEntry;
  close: () => void;
};

export const WorkshopModal = ({ isOpen, workshop, close }: WorkshopModalProps) => {
  const t = useTypedTranslation();

  if (!workshop) {
    return null;
  }

  const { weekDay, time, room, picture, topicKey, leading, price, ticketUrl, isSoldOut } = workshop;

  return (
    <WorkshopModalLayout
      isOpen={isOpen}
      contentLabel={t(topicKey)}
      shouldCloseOnOverlayClick
      onRequestClose={close}
      ariaHideApp={false}
      style={{
        overlay: {
          display: 'flex',
          justifyContent: 'flex-end',
          zIndex: 2
        }
      }}
    >
      <SheetHead $colorKey={getRoomColorKey(room)}>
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
        <WorkshopSections workshop={workshop} />
      </SheetBody>

      <SheetFoot>
        <Typography $size="md">
          {t('workshops.price')}: {price}zł
        </Typography>
        <CtaButton type="button" disabled={isSoldOut} onClick={() => window.open(ticketUrl, '_blank')}>
          {t('workshops.buyTicket')}
        </CtaButton>
      </SheetFoot>
    </WorkshopModalLayout>
  );
};
