import type { Language } from './languages'

export interface UiStrings {
  /** The `<title>` and `og:title`. */
  pageTitle: string
  /** The meta description and `og:description`. */
  pageDescription: string
  subtitle: string
  sourceOnGitHub: string
  close: string
  links: string
  language: string
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  en: {
    pageTitle: 'Atlas · A Learning Roadmap for CharaChorder',
    pageDescription:
      'Atlas · An unofficial learning roadmap for CharaChorder 3D input devices, from before you have a device through chorded entry and beyond.',
    subtitle:
      'An unofficial learning roadmap for CharaChorder 3D input devices — from before you have a device through chorded entry and beyond.',
    sourceOnGitHub: 'Source on GitHub',
    close: 'Close',
    links: 'Links',
    language: 'Language',
  },
  'zh-TW': {
    pageTitle: 'Atlas · CharaChorder 學習路線圖',
    pageDescription:
      'Atlas · 非官方的 CharaChorder 3D 輸入裝置學習路線圖，從還沒拿到裝置開始，一路到和弦輸入以及更進一步。',
    subtitle:
      '非官方的 CharaChorder 3D 輸入裝置學習路線圖 — 從還沒拿到裝置開始，一路到和弦輸入以及更進一步。',
    sourceOnGitHub: 'GitHub 原始碼',
    close: '關閉',
    links: '連結',
    language: '語言',
  },
  ja: {
    pageTitle: 'Atlas · CharaChorder 学習ロードマップ',
    pageDescription:
      'Atlas · CharaChorder 3D 入力デバイスの非公式の学習ロードマップ。デバイスが手元に届く前から、和音入力、さらにその先までを案内します。',
    subtitle:
      'CharaChorder 3D 入力デバイスの非公式の学習ロードマップ — デバイスが手元に届く前から、和音入力、さらにその先まで。',
    sourceOnGitHub: 'GitHub のソースコード',
    close: '閉じる',
    links: 'リンク',
    language: '言語',
  },
}
