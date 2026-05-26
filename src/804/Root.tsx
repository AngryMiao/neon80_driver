'use client';

import {Provider} from 'react-redux';

import {store} from './store';
import Routes from './Routes';
import {I18nextProvider} from "react-i18next";
import i18n from "i18next";
import i18nSpecial from './i18n';

export default () => (
  <Provider store={store}>
    <I18nextProvider i18n={i18nSpecial as typeof i18n}>
      <Routes/>
    </I18nextProvider>
  </Provider>
);
