import { useEffect, useRef } from 'react';
import { useToggle } from '@/hooks/useToggle';

export const useCardExpansion = () => {
  const [isExpanded, toggle, close] = useToggle();
  const titleButtonRef = useRef<HTMLButtonElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const wasExpandedRef = useRef(isExpanded);

  useEffect(() => {
    if (wasExpandedRef.current === isExpanded) return;

    wasExpandedRef.current = isExpanded;

    const buttonToFocus = isExpanded ? backButtonRef.current : titleButtonRef.current;
    buttonToFocus?.focus({ preventScroll: true });
  }, [isExpanded]);

  return { isExpanded, toggle, close, titleButtonRef, backButtonRef };
};
