import { ReactNode, useId } from 'react';
import { FlexColumnLayout } from './FlexColumnLayout';
import { useToggle } from '@/hooks/useToggle';
import { RowLayout } from './RowLayout';
import styled from 'styled-components';
import { Button } from './Button';
import { Icon } from './Icon';
import chevronDownIcon from '@/assets/figmaIcons/chevron_down-icon.svg';

const ChevronIcon = styled(Icon)`
  transition: all 0.2s linear;

  &.active {
    transform: rotate(180deg);
  }
`;

interface ExpandableProps {
  title: ReactNode;
  children: ReactNode;
}

export const Expandable = ({ title, children }: ExpandableProps) => {
  const [isExpanded, toggle] = useToggle();
  const titleId = useId();

  return (
    <FlexColumnLayout $padding="none" $width="100%">
      <RowLayout>
        <div id={titleId}>{title}</div>
        <Button type="button" aria-labelledby={titleId} aria-expanded={isExpanded} onClick={toggle}>
          <ChevronIcon $size="18px" $zIndex={0} $src={chevronDownIcon} className={isExpanded ? `active` : ''} />
        </Button>
      </RowLayout>
      {isExpanded && children}
    </FlexColumnLayout>
  );
};
