import { Typography } from '@/components/Typography';
import { Picture, type PictureType } from '@/components/Picture';
import { OrganizerColors, TextColors } from '@/styles/theme';
import {
  Content,
  DescriptionText,
  DetailImageWrapper,
  DetailsWrapper,
  InstagramLink
} from './OrganizerDetailsCard.styled';

interface OrganizerDetailsCardProps {
  name: string;
  title?: string;
  description?: string;
  instagram: string;
  image: PictureType;
}

export const OrganizerDetailsCard = ({ name, title, description, instagram, image }: OrganizerDetailsCardProps) => {
  return (
    <DetailsWrapper key={name}>
      <DetailImageWrapper>
        <Picture picture={image} alt={name} width={200} height={200} loading="lazy" />
      </DetailImageWrapper>

      <Content $gap="xs" $padding="none">
        <div>
          <Typography $size="lg" $weight="bold" $color={OrganizerColors.accent}>
            {name}
          </Typography>
          {title && (
            <Typography $size="md" $weight="regular" $color={TextColors.secondary}>
              {title}
            </Typography>
          )}
        </div>

        <DescriptionText $size="sm">{description}</DescriptionText>

        <InstagramLink href={`https://www.instagram.com/${instagram}`} target="_blank" rel="noopener noreferrer">
          <Typography $size="sm" $color="inherit" $weight="bold">
            @{instagram}
          </Typography>
        </InstagramLink>
      </Content>
    </DetailsWrapper>
  );
};
