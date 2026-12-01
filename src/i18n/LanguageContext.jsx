import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as en from '../data/content'
import id from '../data/content.id'
import { localize } from './localize'
import ui from './ui'

export const LANGUAGES = ['en', 'id']
const STORAGE_KEY = 'lang'
const content = { en, id: localize(en, id) }

// The browser's main language usually follows the device setting.
// "in" is the old code for Indonesian that some Android devices still report.
function deviceLanguage() {
  const main = window.navigator.languages?.[0] || window.navigator.language || ''
  return /^(id|in)\b/i.test(main) ? 'id' : 'en'
}

// Priority: ?lang= in the URL, then the visitor's last choice, then the device language.
function initialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (LANGUAGES.includes(fromUrl)) return fromUrl
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.includes(saved)) return saved
  } catch {
    // storage unavailable
  }
  return deviceLanguage()
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui[lang].metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang].metaDescription)
  }, [lang])

  const value = useMemo(() => {
    const choose = (next) => {
      setLang(next)
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // storage unavailable
      }
      // keep a ?lang= link from overriding the new choice on reload
      const url = new URL(window.location.href)
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next)
        window.history.replaceState(window.history.state, '', url)
      }
    }
    return { lang, setLang: choose, content: content[lang], t: ui[lang] }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
