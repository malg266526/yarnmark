import { Band } from '@/components/bands/Band';
import { BackgroundColors } from '@/styles/theme';
import { usePhone } from '@/hooks/usePhone';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import styled from 'styled-components';
import { VendorsList } from '../VendorsList';

const VendorsPhoneSection = styled.div`
  width: 100%;
`;

interface VendorsBandProps {
  id: string;
}

export const VendorsBand = ({ id }: VendorsBandProps) => {
  const t = useTypedTranslation();
  const isPhone = usePhone();

  if (isPhone) {
    return (
      <VendorsPhoneSection id={id}>
        <Band.SecondaryTitle>{t('vendors')}</Band.SecondaryTitle>

        <Band.CenteredColumn id={`${id}List`} size="lg" padding="none" color={BackgroundColors.vendors}>
          <VendorsList />
        </Band.CenteredColumn>
      </VendorsPhoneSection>
    );
  }

  return (
    <Band.CenteredColumn id={id} size="md" gap="lg" padding="xxxl" color={BackgroundColors.vendors} justify="center">
      <Band.Title>{t('vendors')}</Band.Title>
      <VendorsList />
    </Band.CenteredColumn>
  );
};
