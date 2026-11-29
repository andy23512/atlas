import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { roadmaps } from '../data/roadmap'
import {
  HTML_LANG,
  STORAGE_KEY,
  detectLanguage,
  isLanguage,
} from './languages'
import type { Language } from './languages'
import { LanguageContext } from './LanguageContext'
import { UI_STRINGS } from './strings'

function readStoredLanguage(): Language | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isLanguage(stored) ? stored : null
  } catch {
    // Storage can be blocked (private mode, strict cookie settings).
    return null
  }
}

function initialLanguage(): Language {
  return readStoredLanguage() ?? detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language])
}

function setMeta(selector: string, value: string) {
  document.querySelector(selector)?.setAttribute('content', value)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage)

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // The choice still applies for this visit.
    }
  }, [])

  useEffect(() => {
    const strings = UI_STRINGS[language]
    document.documentElement.lang = HTML_LANG[language]
    document.title = strings.pageTitle
    setMeta('meta[name="description"]', strings.pageDescription)
    setMeta('meta[property="og:title"]', strings.pageTitle)
    setMeta('meta[property="og:description"]', strings.pageDescription)
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage, strings: UI_STRINGS[language], roadmap: roadmaps[language] }),
    [language, setLanguage],
  )
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
