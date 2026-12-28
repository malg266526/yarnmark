import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Typography } from '@/components/Typography';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import styled, { css } from 'styled-components';
import { Card } from '@/components/Card';
import { RedesignSpacings } from '@/styles/spacings';
import { GrayScale, TextColors } from '@/styles/theme';
import { ScreenSize } from '@/styles/screeen-size';
import { Radius } from '@/styles/cards';
import { FontSize } from '@/styles/font-size';
import { CtaButton } from '@/components/Button';
import { TicketsToggles } from '@/configs/toggles';
import { FairEdition } from '@/configs/fairEditionConfig';
import { TICKETS_URL } from '@/configs/contacts';
import { useBuyTicketVisited } from './useBuyTicketVisited';
import { TicketPrices } from './ticketsConfig';

const TICKET_CARD_WIDTH = '376px';
const TICKET_CARD_MIN_HEIGHT = '500px';

const TicketCardLayout = styled(Card)`
  width: ${TICKET_CARD_WIDTH};
  min-height: ${TICKET_CARD_MIN_HEIGHT};
  padding: ${RedesignSpacings.md} ${RedesignSpacings.xs};
  gap: ${RedesignSpacings.md};
  justify-content: center;

  @media (max-width: ${ScreenSize.phone}) {
    width: 100%;
  }
`;

const TitleWrapper = styled.div`
  padding: ${RedesignSpacings.sm} 0;
`;

const TicketTitle = styled(Typography)`
  color: ${TextColors.secondary};
`;

const TicketPrice = styled(Typography)`
  color: ${TextColors.accent};
`;

const PriceWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${RedesignSpacings.xxs};
`;

const OldPrice = styled(Typography)`
  text-decoration: line-through;
  color: ${GrayScale[600]};
  opacity: 0.7;
`;

const PromoInfo = styled(Typography)`
  color: ${TextColors.secondary};
  font-size: ${FontSize.xs};
  font-weight: 500;
`;

const ShakeAnimationFrames = css`
  @keyframes shake {
    1% {
      transform: rotate(-7deg);
    }

    2% {
      transform: rotate(7deg);
    }

    3% {
      transform: rotate(-7deg);
    }

    4% {
      transform: rotate(7deg);
    }

    5% {
      transform: rotate(-7deg);
    }

    6% {
      transform: rotate(0);
    }

    100% {
      transform: rotate(0);
    }
  }
`;

const BuyTicketLink = styled(CtaButton)<{ $shouldShake?: boolean; disabled?: boolean }>`
  border-radius: ${Radius.xl};
  font-weight: 600;
  font-size: ${FontSize.lg};

  @media (max-width: ${ScreenSize.phone}) {
    font-weight: 400;
    font-size: ${FontSize.md};
  }

  ${ShakeAnimationFrames};

  animation-name: ${({ $shouldShake }) => ($shouldShake ? 'shake' : 'none')};
  animation-duration: 4s;
  animation-iteration-count: infinite;
`;

export const TicketCard = () => {
  const t = useTypedTranslation();
  const [isBuyTicketVisited, setBuyTicketVisited] = useBuyTicketVisited();

  const onBuyTicketClicked = () => setBuyTicketVisited(true);

  const shouldShake = TicketsToggles.enabled && !isBuyTicketVisited;

  return (
    <TicketCardLayout>
      <TitleWrapper>
        <Typography $size="xl">{t('tickets.entrance')}</Typography>
      </TitleWrapper>

      <FlexColumnLayout $padding="none" $gap="md">
        <TicketTitle $size="lg">{t('tickets.eventName')}</TicketTitle>

        {TicketsToggles.enabled ? (
          <BuyTicketLink
            as="a"
            href={TICKETS_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onBuyTicketClicked}
            $shouldShake={shouldShake}
          >
            {t('tickets.buyTicket')}
          </BuyTicketLink>
        ) : (
          <BuyTicketLink disabled $shouldShake={false}>
            {t('tickets.buyTicket')}
          </BuyTicketLink>
        )}

        <Typography $size="sm">
          {t('tickets.eventDateProvisional', { date: FairEdition.upcomingEditionDate })}
        </Typography>

        <Typography $size="sm">{t('welcomeBand.where')}</Typography>
        {TicketsToggles.enabled && (
          <PriceWrapper>
            {TicketPrices.promoEnabled ? (
              <>
                <OldPrice $size="sm">{t('tickets.priceAmount', { price: TicketPrices.regular })}</OldPrice>
                <TicketPrice $size="lg">{t('tickets.priceAmount', { price: TicketPrices.promo })}</TicketPrice>
                <PromoInfo $size="xs">{t('tickets.promoPrice')}</PromoInfo>
              </>
            ) : (
              <TicketPrice $size="lg">{t('tickets.priceAmount', { price: TicketPrices.regular })}</TicketPrice>
            )}
          </PriceWrapper>
        )}
      </FlexColumnLayout>
    </TicketCardLayout>
  );
};
