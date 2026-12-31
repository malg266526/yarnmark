import { InvitationCardWrapper } from './MainPage.styled';
import { PageContent } from '@/components/PageContent';
import { NavigationBand } from './bands/NavigationBand';
import { Header } from '@/components/header/Header';
import { LastEditionBand } from './bands/last-edition/LastEditionBand';
import { InvitationCard } from './InvitationCard';
import { LocationBand } from './bands/LocationBand';
import { usePhone } from '@/hooks/usePhone';
import { CoreInfoBand } from './bands/core-info/CoreInfoBand';
import { Band } from '@/components/bands/Band';
import { WoolPicture } from '@/components/WoolPicture';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { BackgroundColors } from '@/styles/theme';
import { TicketCardBand } from './bands/ticket/TicketCardBand';
import { PatternsBand } from './bands/patterns/PatternsBand';
import { WorkshopsDesktopBand } from './bands/workshops/WorkshopsDesktopBand';
import { FoodBand } from './FoodBand';
import { BandsToggles } from '@/configs/toggles';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';
import { TicketCard } from './bands/ticket/TicketCard';
import { VendorsBand } from './bands/vendors/VendorsBand';
import { CruiseBand } from './bands/cruise/CruiseBand';
import { WorkshopsScheduleMobileBand } from './bands/workshops/WorkshopsScheduleMobileBand';
import { AfterBand } from './bands/after/AfterBand';
import { GoldenPretzelBand } from './bands/GoldenPretzelBand';
import { WorkshopsMobileSchedule } from './bands/workshops/WorkshopsMobileSchedule';
import { TeamAndPartnersBand } from './bands/team-and-partners/TeamAndPartnersBand';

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

          {BandsToggles.vendorsEnabled && <VendorsBand id="vendors" />}

          {BandsToggles.goldenPretzelEnabled && <GoldenPretzelBand id="goldenPretzel" />}

          {BandsToggles.afterEnabled && <AfterBand id="after" />}

          <PatternsBand id="patterns" />

          {BandsToggles.foodEnabled && <FoodBand id="food" />}

          {BandsToggles.teamAndPartnersEnabled && <TeamAndPartnersBand id="teamAndPartners" />}

          <LastEditionBand id="lastEdition" />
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

          {BandsToggles.vendorsEnabled && <VendorsBand id="vendors" />}

          {BandsToggles.cruiseEnabled && <CruiseBand id="cruise" />}

          {BandsToggles.workshopsEnabled && <WorkshopsDesktopBand id="workshops" />}

          {BandsToggles.goldenPretzelEnabled && <GoldenPretzelBand id="goldenPretzel" />}

          {BandsToggles.afterEnabled && <AfterBand id="after" />}

          <PatternsBand id="patterns" />

          {BandsToggles.foodEnabled && <FoodBand id="food" />}

          {BandsToggles.teamAndPartnersEnabled && <TeamAndPartnersBand id="teamAndPartners" />}

          <LastEditionBand id="lastEdition" />
        </>
      )}
    </PageContent>
  );
};
