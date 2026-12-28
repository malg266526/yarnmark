import { InvitationCardWrapper, VendorsPhoneSection } from './MainPage.styled';
import { PageContent } from '@/components/PageContent';
import { NavigationBand } from './bands/NavigationBand';
import { Header } from '../menu/Header';
import { LastEditionBand } from './bands/LastEditionBand';
import { InvitationCard } from './InvitationCard';
import { LocationBand } from './bands/LocationBand';
import { usePhone } from '@/hooks/usePhone';
import { CoreInfoBand } from './mobile/CoreInfoBand';
import { Band } from '@/components/bands/Band';
import { WoolPicture } from '@/components/WoolPicture';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { BackgroundColors } from '@/styles/theme';
import { TicketCardBand } from './bands/ticket/TicketCardBand';
import { PatternsBand } from './bands/PatternsBand';
import { WorkshopsDesktopBand } from './workshops/WorkshopsDesktopBand';
import { FoodBand } from './FoodBand';
import { BandsToggles } from '@/configs/toggles';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';
import { TicketCard } from './bands/ticket/TicketCard';
import { VendorsList } from './VendorsList';
import { CruiseBand } from './bands/CruiseBand';
import { WorkshopsScheduleMobileBand } from './workshops/WorkshopsScheduleMobileBand';
import { AfterBand } from './bands/AfterBand';
import { GoldenPretzelBand } from './bands/GoldenPretzelBand';
import { WorkshopsMobileSchedule } from './workshops/WorkshopsMobileSchedule';
import { TeamAndPartnersBand } from './bands/TeamAndPartnersBand';

export const MainPage = () => {
  const isPhone = usePhone();
  const t = useTypedTranslation();

  return (
    <PageContent $variant="wide" $padding="none">
      <Header />

      {isPhone ? (
        <>
          <InvitationCard id="invitationCard" />
          <CoreInfoBand id="coreInfo" />

          <Band.CenteredColumn color={BackgroundColors.ticketBand} id="tickets" size="lg" padding="lg">
            <TicketCard />
          </Band.CenteredColumn>

          {BandsToggles.workshopsEnabled && BandsToggles.workshopsScheduleEnabled && (
            <WorkshopsScheduleMobileBand id="schedule" />
          )}

          {BandsToggles.cruiseEnabled && <CruiseBand id="cruise" />}

          {BandsToggles.workshopsEnabled && (
            <>
              <Band.SecondaryTitle>{t('workshops.title', EDITION_TITLE_OPTIONS)}</Band.SecondaryTitle>
              <Band.Empty id="workshops" padding="xs" color="white">
                <WorkshopsMobileSchedule />
              </Band.Empty>
            </>
          )}

          {BandsToggles.vendorsEnabled && (
            <VendorsPhoneSection id="vendors">
              <Band.SecondaryTitle>{t('vendors')}</Band.SecondaryTitle>

              <Band.CenteredColumn id="vendorsList" size="lg" padding="none" color={BackgroundColors.vendors}>
                <VendorsList />
              </Band.CenteredColumn>
            </VendorsPhoneSection>
          )}

          {BandsToggles.goldenPretzelEnabled && <GoldenPretzelBand id="goldenPretzel" />}

          {BandsToggles.afterEnabled && <AfterBand id="after" />}

          <PatternsBand id="patterns" />

          {BandsToggles.foodEnabled && <FoodBand id="food" />}

          {BandsToggles.teamAndPartnersEnabled && <TeamAndPartnersBand id="teamAndPartners" />}

          <Band.Empty id="lastEdition" color={BackgroundColors.ticketBand} padding="sm">
            <LastEditionBand />
          </Band.Empty>
        </>
      ) : (
        <>
          <Band.Wallpaper id="invitation" picture={<WoolPicture />} size="xl" justify="flex-start">
            <InvitationCardWrapper>
              <InvitationCard />
            </InvitationCardWrapper>
          </Band.Wallpaper>

          <NavigationBand id="navigation" />

          <TicketCardBand id="tickets" />

          <LocationBand id="location" />

          {BandsToggles.vendorsEnabled && (
            <Band.CenteredColumn
              id="vendors"
              size="md"
              gap="lg"
              padding="xxxl"
              color={BackgroundColors.vendors}
              justify="center"
            >
              <Band.Title>{t('vendors')}</Band.Title>
              <VendorsList />
            </Band.CenteredColumn>
          )}

          {BandsToggles.cruiseEnabled && <CruiseBand id="cruise" />}

          {BandsToggles.workshopsEnabled && <WorkshopsDesktopBand id="workshops" />}

          {BandsToggles.goldenPretzelEnabled && <GoldenPretzelBand id="goldenPretzel" />}

          {BandsToggles.afterEnabled && <AfterBand id="after" />}

          <PatternsBand id="patterns" />

          {BandsToggles.foodEnabled && <FoodBand id="food" />}

          {BandsToggles.teamAndPartnersEnabled && <TeamAndPartnersBand id="teamAndPartners" />}

          <Band.CenteredColumn id="lastEdition" color={BackgroundColors.lastEditionBand} padding="sm" gap="lg">
            <LastEditionBand />
          </Band.CenteredColumn>
        </>
      )}
    </PageContent>
  );
};
