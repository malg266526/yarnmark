import emailIconUrl from '../../assets/figmaIcons/email_icon.svg';
import instagramIconUrl from '../../assets/figmaIcons/instagram_icon.svg';
import talkImageUrl from '../../assets/iconify/talk.svg';
import {
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MARKETING_EMAIL,
  WORKSHOPS_EMAIL
} from '@/configs/contacts.ts';
import { usePhone } from '@/hooks/usePhone.ts';
import { useTypedTranslation } from '@/translations/useTypedTranslation.ts';
import { FlexColumnLayout } from '../FlexColumnLayout';
import { Icon } from '../Icon';
import { MinimalistLayout } from '../MinimalistLayout';
import { RowLayout } from '../RowLayout';
import { Typography } from '../Typography';
import {
  FooterContacts,
  FooterInstagramLink,
  FooterRoot,
  LeftBackgroundImage,
  TransparentText,
  VanillaLink
} from './Footer.styled';

export const Footer = () => {
  const t = useTypedTranslation();
  const isPhone = usePhone();

  const textSize = isPhone ? 'sm' : 'md';
  const iconSize = isPhone ? 'md' : 'lg';

  return (
    <FooterRoot id="footer">
      <TransparentText>Dziewiarskie targi welny krakow 2027</TransparentText>

      <MinimalistLayout>
        <Typography $size={isPhone ? 'xl' : 'xxl'}>{t('contactPage.title')}</Typography>

        <FooterContacts>
          <FooterInstagramLink href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            <RowLayout>
              <Icon $size={iconSize} $src={instagramIconUrl} />
              <Typography $size={textSize}>{INSTAGRAM_HANDLE}</Typography>
            </RowLayout>
          </FooterInstagramLink>
          <FlexColumnLayout $gap="sm" $padding="none" $align="flex-end">
            <VanillaLink href={`mailto:${CONTACT_EMAIL}`} target="_blank" rel="noreferrer">
              <RowLayout>
                <Icon $size={iconSize} $src={emailIconUrl} />
                <Typography $size={textSize}>{CONTACT_EMAIL}</Typography>
              </RowLayout>
            </VanillaLink>

            <VanillaLink href={`mailto:${MARKETING_EMAIL}`} target="_blank" rel="noreferrer">
              <FlexColumnLayout $gap="none" $padding="none" $align="flex-end">
                <Typography $size="sm">{t('contactPage.marketingEmailLabel')}</Typography>
                <RowLayout>
                  <Icon $size={iconSize} $src={emailIconUrl} />
                  <Typography $size={textSize}>{MARKETING_EMAIL}</Typography>
                </RowLayout>
              </FlexColumnLayout>
            </VanillaLink>

            <VanillaLink href={`mailto:${WORKSHOPS_EMAIL}`} target="_blank" rel="noreferrer">
              <FlexColumnLayout $gap="none" $padding="none" $align="flex-end">
                <Typography $size="sm">{t('contactPage.workshopsEmailLabel')}</Typography>
                <RowLayout>
                  <Icon $size={iconSize} $src={emailIconUrl} />
                  <Typography $size={textSize}>{WORKSHOPS_EMAIL}</Typography>
                </RowLayout>
              </FlexColumnLayout>
            </VanillaLink>
          </FlexColumnLayout>
        </FooterContacts>

        <LeftBackgroundImage src={talkImageUrl} alt="talk_icon" />
      </MinimalistLayout>
    </FooterRoot>
  );
};
