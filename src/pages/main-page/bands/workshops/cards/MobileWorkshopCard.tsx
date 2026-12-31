import { Picture } from '@/components/Picture';
import { Typography } from '@/components/Typography';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';
import { BackgroundColors, TextColors } from '@/styles/theme';
import { WorkshopsEntry } from '../workshopsData';
import { Ribbon } from './Ribbon';
import { Button, CtaButton } from '@/components/Button.tsx';
import { useToggle } from '@/hooks/useToggle';
import verticalRibbonIcon from '@/assets/figmaIcons/vertical_ribbon.svg';
import { Icon } from '@/components/Icon';
import backIcon from '@/assets/figmaIcons/back_arrow_icon.svg';
import closeIcon from '@/assets/figmaIcons/simple_close_icon.svg';
import { RowLayout } from '@/components/RowLayout';
import { CardLayout } from './CardLayout';
import { WorkshopPrice } from './WorkshopPrice';
import { FontSize } from '@/styles/font-size';
import { TextToListFormatter } from '@/components/TextToListFormatter';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Expandable } from '@/components/Expandable';

const MobileCardLayout = styled(CardLayout)<{ $isExpanded?: boolean }>`
  flex-direction: ${({ $isExpanded }) => ($isExpanded ? 'column' : 'row')};
`;

const GoBackButtons = styled(RowLayout)`
  margin-bottom: -${Spacing.xs};
`;

const InfoSection = styled.div<{ $isExpanded?: boolean }>`
  display: flex;
  width: 100%;
  height: 100%;
  flex-direction: column;

  justify-content: space-around;
  align-items: center;
  gap: ${({ $isExpanded }) => ($isExpanded ? Spacing.sm : Spacing.xs)};
  text-align: center;

  overflow: ${({ $isExpanded }) => ($isExpanded ? 'auto' : 'visible')};
`;

const VerticalRibbonIcon = styled.div<{ $src: string }>`
  background: url(${({ $src }) => $src}) no-repeat center;
  background-size: cover;

  height: 100%;

  transform: rotate(180deg);

  color: #fff;
  writing-mode: vertical-rl;
  text-orientation: mixed;

  text-align: center;
`;

const SmallCtaButton = styled(CtaButton)`
  font-size: ${FontSize.sm};
`;

const WorkshopSectionTitle = styled(Typography)`
  color: ${TextColors.secondary};
`;

const VerticalRibbonTextWrapper = styled.div`
  width: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface MobileWorkshopCardProps {
  workshop: WorkshopsEntry;
}

export const MobileWorkshopCard = ({ workshop }: MobileWorkshopCardProps) => {
  const t = useTypedTranslation();
  const [isExpanded, toggle, close] = useToggle();

  const openOnClick = () => {
    if (!isExpanded) toggle();
  };

  return (
    <MobileCardLayout onClick={openOnClick} $isExpanded={isExpanded}>
      {isExpanded && (
        <GoBackButtons $wide $justify="space-between">
          <Button onClick={close}>
            <Icon $size="28px" $zIndex={0} $src={backIcon} />
          </Button>

          <Button onClick={close}>
            <Icon $size="28px" $zIndex={0} $src={closeIcon} />
          </Button>
        </GoBackButtons>
      )}

      {isExpanded ? (
        <Ribbon $color={BackgroundColors.mobileRibbon}>
          <Typography $size="sm">{workshop.time}</Typography>
          <Typography $size="sm">{t(`workshops.room.${workshop.room}`)}</Typography>
        </Ribbon>
      ) : (
        <VerticalRibbonIcon $src={verticalRibbonIcon}>
          <VerticalRibbonTextWrapper>
            <Typography $size="sm">{workshop.time}</Typography>
          </VerticalRibbonTextWrapper>
        </VerticalRibbonIcon>
      )}

      <Picture
        picture={{
          fallbackUrl: workshop.picture.fallback,
          sources: workshop.picture.sources
        }}
        alt={t(workshop.topicKey)}
        width={106}
        height={106}
        style={{ borderRadius: '50%', objectFit: 'cover' }}
      />

      <InfoSection id="info-section" $isExpanded={isExpanded}>
        {isExpanded ? (
          <FlexColumnLayout $padding="none" $width="100%" $gap="sm">
            <Expandable title={<WorkshopSectionTitle $size="md">{t('workshops.learnTitle')}</WorkshopSectionTitle>}>
              <Typography $size="sm">
                <TextToListFormatter text={workshop.description ? t(workshop.description) : 'Todo'} />
              </Typography>
            </Expandable>

            {workshop.materials && (
              <Expandable
                title={<WorkshopSectionTitle $size="md">{t('workshops.materialsTitle')}</WorkshopSectionTitle>}
              >
                <Typography $size="sm">
                  <TextToListFormatter text={t(workshop.materials)} />
                </Typography>
              </Expandable>
            )}

            {workshop.aboutMe && (
              <Expandable
                title={<WorkshopSectionTitle $size="md">{t('workshops.aboutInstructor')}</WorkshopSectionTitle>}
              >
                <Typography $size="sm">
                  <TextToListFormatter text={t(workshop.aboutMe)} />
                </Typography>
              </Expandable>
            )}
          </FlexColumnLayout>
        ) : (
          <Typography $size="sm">{t(workshop.topicKey)}</Typography>
        )}

        <WorkshopPrice workshop={workshop} />

        <SmallCtaButton
          disabled={workshop.isSoldOut}
          // Todo: add toggle in workshops config
          onClick={(event) => {
            event.stopPropagation();
            window.open(workshop.ticketUrl, '_blank');
          }}
        >
          {t('workshops.buyTicket')}
        </SmallCtaButton>
      </InfoSection>
    </MobileCardLayout>
  );
};
