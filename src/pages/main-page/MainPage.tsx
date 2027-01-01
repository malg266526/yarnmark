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
import { BackgroundColors } from '@/styles/theme';
import { TicketCardBand } from './bands/ticket/TicketCardBand';
import { PatternsBand } from './bands/patterns/PatternsBand';
import { WorkshopsBand } from './bands/workshops/WorkshopsBand';
import { FoodBand } from './FoodBand';
import { BandsToggles } from '@/configs/toggles';
import { TicketCard } from './bands/ticket/TicketCard';
import { VendorsBand } from './bands/vendors/VendorsBand';
import { CruiseBand } from './bands/cruise/CruiseBand';
import { WorkshopListSection } from './bands/workshops/sections/WorkshopListSection';
import { ScheduleMapSection } from './bands/workshops/sections/ScheduleMapSection';
import { AfterBand } from './bands/after/AfterBand';
import { GoldenPretzelBand } from './bands/golden-pretzel/GoldenPretzelBand';
import { TeamAndPartnersBand } from './bands/team-and-partners/TeamAndPartnersBand';

export const MainPage = () => {
  const isPhone = usePhone();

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
            <ScheduleMapSection id="schedule" />
          )}

          {BandsToggles.cruiseEnabled && <CruiseBand id="cruise" />}

          {BandsToggles.workshopsEnabled && <WorkshopListSection id="workshops" />}

          {BandsToggles.vendorsEnabled && <VendorsBand id="vendors" />}

          {BandsToggles.goldenPretzelEnabled && (
            <>
              <GoldenPretzelBand id="goldenPretzel" />
              <GoldenPretzelBand id="goldenPretzelMedallion" variant="medallion" />
              <GoldenPretzelBand id="goldenPretzelFrame" variant="frame" />
              <GoldenPretzelBand id="goldenPretzelJourney" variant="journey" />
            </>
          )}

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

          {BandsToggles.workshopsEnabled && <WorkshopsBand id="workshops" />}

          {BandsToggles.goldenPretzelEnabled && (
            <>
              <GoldenPretzelBand id="goldenPretzel" />
              <GoldenPretzelBand id="goldenPretzelMedallion" variant="medallion" />
              <GoldenPretzelBand id="goldenPretzelFrame" variant="frame" />
              <GoldenPretzelBand id="goldenPretzelJourney" variant="journey" />
            </>
          )}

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
