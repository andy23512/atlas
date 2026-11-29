import { createContext, useContext } from 'react'
import { roadmaps } from '../data/roadmap'
import type { RoadmapSection } from '../data/roadmap'
import { DEFAULT_LANGUAGE } from './languages'
import type { Language } from './languages'
import { UI_STRINGS } from './strings'
import type { UiStrings } from './strings'

export interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  strings: UiStrings
  roadmap: RoadmapSection[]
}

/** Without a provider the app is English, so components can be rendered on their own. */
export const LanguageContext = createContext<LanguageContextValue>({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => {},
  strings: UI_STRINGS[DEFAULT_LANGUAGE],
  roadmap: roadmaps[DEFAULT_LANGUAGE],
})

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext)
}
