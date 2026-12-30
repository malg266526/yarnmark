import { createRoot } from 'react-dom/client';
import { App } from './App';
import { I18nextProvider } from 'react-i18next';
import { BrowserRouter } from 'react-router';
import i18next from 'i18next';
import { en } from './translations/en';
import { pl } from './translations/pl';
import { LANGUAGE_STORAGE_KEY, resolveInitialLanguage } from './translations/languageUtils';

const defaultLanguage = resolveInitialLanguage(localStorage.getItem(LANGUAGE_STORAGE_KEY), navigator.language);

i18next.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});

i18next.init({
  interpolation: { escapeValue: false }, // React already does escaping
  lng: defaultLanguage,

  resources: {
    en,
    pl
  }
});

const root = createRoot(document.querySelector('#app')!);

root.render(
  <I18nextProvider i18n={i18next}>
    <BrowserRouter basename="/">
      <App />
    </BrowserRouter>
  </I18nextProvider>
);
