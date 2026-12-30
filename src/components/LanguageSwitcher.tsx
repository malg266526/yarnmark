import { useTranslation } from 'react-i18next';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import styled, { css } from 'styled-components';
import { KeyboardEvent, useId, useRef } from 'react';
import { Spacing } from '@/styles/spacings';
import polandIcon from '@/assets/figmaIcons/poland_round_icon.svg';
import greatBritainIcon from '@/assets/figmaIcons/great_britain_round_icon.svg';
import { Icon } from '@/components/Icon';
import { useToggle } from '@/hooks/useToggle';
import chevronDownIcon from '@/assets/figmaIcons/chevron_down-icon.svg';
import { Button } from '@/components/Button';
import { BackgroundColors } from '@/styles/theme';
import { ScreenSize } from '@/styles/screeen-size';
import { usePhone } from '@/hooks/usePhone';
import { LANGUAGE_STORAGE_KEY } from '@/translations/languageUtils';

const Root = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${Spacing.xs};
`;

const focusStyle = css`
  &:focus-visible {
    outline: 2px solid ${BackgroundColors.green.medium};
    outline-offset: -2px;
  }
`;

const CurrentLanguageRow = styled.button<{ $justify?: 'center' | 'space-between' }>`
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: ${({ $justify }) => $justify || 'space-between'};
  cursor: pointer;
  padding: ${Spacing.xxs};

  @media (max-width: ${ScreenSize.phone}) {
    gap: ${Spacing.xs};
  }

  ${focusStyle}
`;

const FlagButton = styled(Button)`
  ${focusStyle}
`;

const ChevronIcon = styled(Icon)`
  transition: all 0.2s linear;

  &.active {
    transform: rotate(180deg);
  }
`;

const Flags = styled.div<{ $isOpen?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  max-height: ${({ $isOpen }) => ($isOpen ? '120px' : '0px')};
  transition: all 0.2s ease-in;
  overflow: hidden;
  gap: ${Spacing.xxs};
  background-color: ${BackgroundColors.ticketBand};
  border-radius: 6px;

  @media (max-width: ${ScreenSize.phone}) {
    align-items: flex-start;
    position: absolute;
    top: 100px;
    left: 10px;
    background-color: white;
    padding: ${({ $isOpen }) => ($isOpen ? Spacing.xs : '0px')};
    max-height: ${({ $isOpen }) => ($isOpen ? '180px' : '0px')};
  }
`;

export type LanguageOption = 'pl' | 'en';

const FlagsSrc: Record<string, string> = {
  pl: polandIcon,
  en: greatBritainIcon
};

interface LanguageSwitcherProps {
  isOpen?: boolean;
}

export const LanguageSwitcher = ({ isOpen }: LanguageSwitcherProps) => {
  const isPhone = usePhone();

  const [, i18n] = useTranslation('common');
  const t = useTypedTranslation();

  const { language, changeLanguage } = i18n;

  const flagSrc: string = FlagsSrc[language];

  const [isLanguageSwitchOpen, toggleLanguageSwitch, closeSwitch] = useToggle();

  const toggleRef = useRef<HTMLButtonElement>(null);
  const flagsId = useId();

  const closeAndRestoreFocus = () => {
    closeSwitch();
    toggleRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isLanguageSwitchOpen) {
      closeAndRestoreFocus();
    }
  };

  const onChangeLanguageClicked = (language: LanguageOption) => {
    changeLanguage(language);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    closeAndRestoreFocus();
  };

  const flagIconSize = isPhone ? 'lg' : 'sm';
  const chevronIconSize = isPhone ? 'sm' : '18px';

  return (
    <Root onKeyDown={onKeyDown}>
      <CurrentLanguageRow
        ref={toggleRef}
        type="button"
        aria-label={t('languageSwitcher.choose')}
        aria-expanded={isLanguageSwitchOpen}
        aria-controls={flagsId}
        onClick={toggleLanguageSwitch}
        $justify={isOpen ? 'space-between' : 'center'}
      >
        <Icon $size={flagIconSize} $zIndex={0} $src={flagSrc} />

        {isOpen && (
          <ChevronIcon
            $size={chevronIconSize}
            $zIndex={0}
            $src={chevronDownIcon}
            className={isLanguageSwitchOpen ? `active` : ''}
          />
        )}
      </CurrentLanguageRow>

      <Flags id={flagsId} $isOpen={isLanguageSwitchOpen} inert={!isLanguageSwitchOpen}>
        <FlagButton
          onClick={() => onChangeLanguageClicked('pl')}
          aria-label={t('languageSwitcher.pl')}
          aria-current={language === 'pl'}
        >
          <Icon $size={flagIconSize} $src={polandIcon} />
        </FlagButton>
        <FlagButton
          onClick={() => onChangeLanguageClicked('en')}
          aria-label={t('languageSwitcher.en')}
          aria-current={language === 'en'}
        >
          <Icon $size={flagIconSize} $src={greatBritainIcon} />
        </FlagButton>
      </Flags>
    </Root>
  );
};
