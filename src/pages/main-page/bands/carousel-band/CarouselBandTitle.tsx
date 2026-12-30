import { ReactNode } from 'react';
import { Typography } from '@/components/Typography';
import { usePhone } from '@/hooks/usePhone';

type CarouselBandTitleProps = {
  as?: 'h2';
  children: ReactNode;
};

export const CarouselBandTitle = ({ as, children }: CarouselBandTitleProps) => {
  const isPhone = usePhone();

  return (
    <Typography as={as} $size={isPhone ? 'lg' : 'xl'} $weight="bold">
      {children}
    </Typography>
  );
};
