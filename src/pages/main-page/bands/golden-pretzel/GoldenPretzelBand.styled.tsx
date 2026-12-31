import styled from 'styled-components';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Typography } from '@/components/Typography';
import { Spacing } from '@/styles/spacings';

export const ParagraphsColumn = styled(FlexColumnLayout)`
  padding-bottom: ${Spacing.xs};
`;

export const Paragraph = styled(Typography)`
  max-width: 600px;
  text-align: center;
`;
