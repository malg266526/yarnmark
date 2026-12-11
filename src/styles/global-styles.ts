import { createGlobalStyle } from 'styled-components';
import { FontToScreenSize } from './font-to-screen-size';
import { rebootStyles } from './reboot';
import { ScreenSize } from './screeen-size';
import { TextColors } from './theme';

export const GlobalStyle = createGlobalStyle`
  ${rebootStyles}

  html {
    font-size: ${FontToScreenSize.pc};

    @media (max-width: ${ScreenSize.smallPc}) {
      font-size: ${FontToScreenSize.smallPc};
    }

    @media (max-width: ${ScreenSize.tablet}) {
      font-size: ${FontToScreenSize.tablet};
    }

    @media (max-width: ${ScreenSize.phone}) {
      font-size: ${FontToScreenSize.phone};
    }
  }

  body {
    font-family: 'Love Ya Like A Sister', sans-serif !important;
    color: ${TextColors.primary};
  }

  p {
    margin-top: initial;
    margin-bottom: initial;
  }
`;
