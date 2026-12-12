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
import { useBuyTicketVisited } from './useBuyTicketVisited';
import { TicketPrices } from './ticketsConfig';

const TicketCardLayout = styled(Card)`
  width: 376px;
  height: 500px;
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

  animation-name: shake;
  animation-duration: 4s;
  animation-iteration-count: infinite;
  animation-play-state: ${({ $shouldShake }) => ($shouldShake ? 'running' : 'paused')};
`;

export const TicketCard = () => {
  const t = useTypedTranslation();
  const [isBuyTicketVisited, setBuyTicketVisited] = useBuyTicketVisited();

  const onBuyTicketClicked = () => {
    setBuyTicketVisited(true);
    window.open('https://wloczykijki.pl/pl/c/Krakoski-Yarnmark-bilety/357', '_blank');
  };

  const shouldShake = TicketsToggles.enabled && !isBuyTicketVisited;

  return (
    <TicketCardLayout>
      <TitleWrapper>
        <Typography $size="xl">{t('tickets.entrance')}</Typography>
      </TitleWrapper>

      <FlexColumnLayout $padding="none" $gap="md">
        <TicketTitle $size="lg">Yarnmark</TicketTitle>

        <BuyTicketLink
          onClick={onBuyTicketClicked}
          aria-label="buy_ticket"
          $shouldShake={shouldShake}
          disabled={!TicketsToggles.enabled}
        >
          {t('tickets.buyTicket')}
        </BuyTicketLink>

        <Typography $size="sm">
          {t('tickets.eventDateProvisional', { date: FairEdition.upcomingEditionDate })}
        </Typography>

        <Typography $size="sm">Hala 100-lecia KS Cracovia</Typography>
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
