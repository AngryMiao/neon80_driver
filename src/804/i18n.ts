import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enTranslation from './locales/en/translation.json'
import zhTranslation from './locales/zh/translation.json'

const resources = {
  en: {
    translation: enTranslation,
  },
  zh: {
    translation: zhTranslation,
  },
}

type SupportedLanguage = keyof typeof resources

const DEFAULT_LANGUAGE: SupportedLanguage = 'en'

const hasBrowserRuntime = () => typeof window !== 'undefined'

const isSupportedLanguage = (language: string | null | undefined): language is SupportedLanguage =>
  Boolean(language && language in resources)

const getUserLanguage = () => {
  if (!hasBrowserRuntime()) {
    return null
  }

  return window.localStorage.getItem('userLanguage')
}

const getBrowserLanguage = () => {
  if (!hasBrowserRuntime()) {
    return DEFAULT_LANGUAGE
  }

  const languages = window.navigator.languages || [window.navigator.language]
  return languages[0] ?? DEFAULT_LANGUAGE
}

const resolveInitialLanguage = (): SupportedLanguage => {
  const userLanguage = getUserLanguage()
  if (isSupportedLanguage(userLanguage)) {
    return userLanguage
  }

  const browserLanguage = getBrowserLanguage().split('-')[0]
  if (isSupportedLanguage(browserLanguage)) {
    return browserLanguage
  }

  return DEFAULT_LANGUAGE
}

i18n.use(initReactI18next).init({
  resources,
  lng: resolveInitialLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
