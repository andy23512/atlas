import type { Language } from '../i18n/languages'
import { roadmapEn } from './roadmap.en'
import { roadmapJa } from './roadmap.ja'
import { roadmapZhTw } from './roadmap.zh-TW'
import type { RoadmapSection } from './roadmap.types'

export type {
  RoadmapDetail,
  RoadmapItem,
  RoadmapLink,
  RoadmapSection,
} from './roadmap.types'

/** The roadmap in every supported language; all three share one structure. */
export const roadmaps: Record<Language, RoadmapSection[]> = {
  en: roadmapEn,
  'zh-TW': roadmapZhTw,
  ja: roadmapJa,
}

/** The English roadmap, which is also the fallback language. */
export const roadmap = roadmapEn
