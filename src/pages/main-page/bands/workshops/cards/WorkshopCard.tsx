import { Picture } from '@/components/Picture';
import { Typography } from '@/components/Typography';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';
import { WorkshopsEntry } from '../workshopsData';
import { Ribbon } from './Ribbon';
import { CardCtaButton, CardTitleButton } from './CardButtons.styled';
import { CardLayout } from './CardLayout';
import { WorkshopPrice } from './WorkshopPrice';

const InfoSection = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;

  justify-content: space-around;
  align-items: center;
  gap: ${Spacing.sm};
  padding-top: ${Spacing.md};
  text-align: center;
`;

interface WorkshopCardProps {
  workshop: WorkshopsEntry;
  onClick?: (workshop: WorkshopsEntry) => void;
}

export const WorkshopCard = ({ workshop, onClick }: WorkshopCardProps) => {
  const t = useTypedTranslation();

  return (
    <CardLayout>
      <Ribbon>
        <Typography $size="lg">{workshop.time}</Typography>
      </Ribbon>

      <Picture
        picture={{
          fallbackUrl: workshop.picture.fallback,
          sources: workshop.picture.sources
        }}
        alt={t(workshop.topicKey)}
        width={150}
        height={150}
        style={{ borderRadius: '50%', objectFit: 'cover' }}
      />

      <CardCtaButton disabled={workshop.isSoldOut} onClick={() => window.open(workshop.ticketUrl, '_blank')}>
        {t('workshops.buyTicket')}
      </CardCtaButton>

      <InfoSection>
        <CardTitleButton type="button" onClick={() => onClick?.(workshop)}>
          <Typography as="span" $size="lg">
            {t(workshop.topicKey)}
          </Typography>
        </CardTitleButton>

        <WorkshopPrice workshop={workshop} size="md" />
      </InfoSection>
    </CardLayout>
  );
};
