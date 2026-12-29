import { Picture, type PictureType } from '@/components/Picture';
import { Typography } from '@/components/Typography';
import { TextColors } from '@/styles/theme';
import { AvatarButton, NameGroup } from './TeamAndPartnersBand.styled';

type OrganizerAvatarProps = {
  name: string;
  title: string;
  image: PictureType;
  imageSize: number;
  isActive: boolean;
  onClick: () => void;
};

export const OrganizerAvatar = ({ name, title, image, imageSize, isActive, onClick }: OrganizerAvatarProps) => (
  <AvatarButton $active={isActive} aria-pressed={isActive} onClick={onClick}>
    <Picture picture={image} alt="" width={imageSize} height={imageSize} loading="lazy" />
    <NameGroup>
      <Typography $size="md" $weight="bold">
        {name}
      </Typography>
      <Typography $size="md" $weight="regular" $color={TextColors.secondary}>
        {title}
      </Typography>
    </NameGroup>
  </AvatarButton>
);
