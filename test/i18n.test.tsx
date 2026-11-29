import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from '../src/App'
import { roadmaps } from '../src/data/roadmap'
import type { RoadmapSection } from '../src/data/roadmap'
import { LanguageProvider } from '../src/i18n/LanguageProvider'
import { LANGUAGES, STORAGE_KEY, detectLanguage } from '../src/i18n/languages'
import type { Language } from '../src/i18n/languages'
import { UI_STRINGS } from '../src/i18n/strings'

const languages = LANGUAGES.map((l) => l.id)
const others = languages.filter((l) => l !== 'en')

const urlsOf = (roadmap: RoadmapSection[]) =>
  roadmap.map((s) => s.items.map((i) => (i.links ?? []).map((l) => l.url)))
const shapeOf = (roadmap: RoadmapSection[]) =>
  roadmap.map((s) => ({
    items: s.items.map((i) => ({
      note: (i.note ?? '').match(/\d+/g),
      links: i.links?.length ?? 0,
      details: (i.details ?? []).map((d) => ({
        heading: d.heading !== undefined,
        paragraphs: d.paragraphs?.length ?? 0,
        bullets: d.bullets?.length ?? 0,
      })),
    })),
  }))

describe('translated roadmaps', () => {
  it('have the same sections, items, blocks, links and speed numbers in every language', () => {
    for (const language of others) {
      expect(shapeOf(roadmaps[language]), language).toEqual(shapeOf(roadmaps.en))
    }
  })

  it('point to the same addresses, except that blog posts link to the blog in that language', () => {
    const isBlog = (url: string) => url.startsWith('https://andy23512.github.io/blog')
    const withoutBlog = (roadmap: RoadmapSection[]) =>
      urlsOf(roadmap).map((section) => section.map((item) => item.filter((u) => !isBlog(u))))
    for (const language of others) {
      expect(withoutBlog(roadmaps[language]), language).toEqual(withoutBlog(roadmaps.en))
    }
  })

  it('link every blog post to the edition in the matching language', () => {
    const base: Record<Language, string> = {
      en: 'https://andy23512.github.io/blog/',
      'zh-TW': 'https://andy23512.github.io/blog-zh-tw/',
      ja: 'https://andy23512.github.io/blog-ja/',
    }
    for (const language of languages) {
      const blogUrls = roadmaps[language]
        .flatMap((s) => s.items)
        .flatMap((i) => i.links ?? [])
        .map((l) => l.url)
        .filter((u) => u.startsWith('https://andy23512.github.io/blog'))
      expect(blogUrls, language).toHaveLength(2)
      for (const url of blogUrls) expect(url.startsWith(base[language]), url).toBe(true)
    }
  })

  it('write speed notes as "label：low–high" in the same numbers as English', () => {
    for (const language of others) {
      for (const item of roadmaps[language].flatMap((s) => s.items)) {
        if (item.note !== undefined) expect(item.note, item.title).toMatch(/^\S.*[：:] ?\d+–\d+$/)
      }
    }
  })

  it('have unique titles, since they are React keys', () => {
    for (const language of languages) {
      const titles = roadmaps[language].flatMap((s) => [s.title, ...s.items.map((i) => i.title)])
      expect(new Set(titles).size, language).toBe(titles.length)
    }
  })
})

describe('detectLanguage', () => {
  it('maps browser languages to supported ones, using the first that is recognised', () => {
    expect(detectLanguage(['ja-JP'])).toBe('ja')
    expect(detectLanguage(['ja'])).toBe('ja')
    expect(detectLanguage(['zh-TW'])).toBe('zh-TW')
    expect(detectLanguage(['zh-Hant-HK'])).toBe('zh-TW')
    expect(detectLanguage(['en-US', 'ja'])).toBe('en')
    expect(detectLanguage(['fr-FR', 'ja'])).toBe('ja')
  })

  it('uses English for Simplified Chinese and for anything unsupported', () => {
    expect(detectLanguage(['zh-CN'])).toBe('en')
    expect(detectLanguage(['zh-Hans'])).toBe('en')
    expect(detectLanguage(['fr'])).toBe('en')
    expect(detectLanguage([])).toBe('en')
  })
})

describe('language switching in the app', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  const renderApp = () =>
    render(
      <LanguageProvider>
        <App />
      </LanguageProvider>,
    )

  it('starts in English in the test browser and offers all three languages', () => {
    renderApp()
    const select = screen.getByRole('combobox', { name: 'Language' }) as HTMLSelectElement
    expect(select.value).toBe('en')
    expect([...select.options].map((o) => o.textContent)).toEqual(['English', '繁體中文', '日本語'])
  })

  it('switches the whole page, remembers the choice and updates the document', () => {
    const { container } = renderApp()
    for (const language of others) {
      fireEvent.change(screen.getByRole('combobox'), { target: { value: language } })
      expect(localStorage.getItem(STORAGE_KEY)).toBe(language)
      expect(document.title).toBe(UI_STRINGS[language].pageTitle)
      expect(document.documentElement.lang).toBe(language)
      expect(container.querySelector('.app-subtitle')!.textContent).toBe(UI_STRINGS[language].subtitle)
      expect([...container.querySelectorAll('.roadmap-section h2')].map((h) => h.textContent)).toEqual(
        roadmaps[language].map((s) => s.title),
      )
      expect(screen.getByRole('link', { name: UI_STRINGS[language].sourceOnGitHub })).toBeTruthy()
    }
  })

  it('translates the detail panel too', () => {
    renderApp()
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'ja' } })
    const item = roadmaps.ja.flatMap((s) => s.items).find((i) => i.details?.length && i.links?.length)!
    fireEvent.click(screen.getByRole('button', { name: item.title }))
    const dialog = screen.getByRole('dialog', { name: item.title })
    expect(dialog.textContent).toContain(UI_STRINGS.ja.links)
    expect(screen.getByRole('button', { name: UI_STRINGS.ja.close })).toBeTruthy()
  })

  it('uses the language saved on an earlier visit', () => {
    localStorage.setItem(STORAGE_KEY, 'zh-TW')
    renderApp()
    expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('zh-TW')
    expect(document.title).toBe(UI_STRINGS['zh-TW'].pageTitle)
  })

  it('reads Japanese saved as "jp" (the old code) as "ja"', () => {
    localStorage.setItem(STORAGE_KEY, 'jp')
    renderApp()
    expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('ja')
    expect(document.documentElement.lang).toBe('ja')
  })

  it('ignores a saved value that is not a supported language', () => {
    localStorage.setItem(STORAGE_KEY, 'klingon')
    renderApp()
    expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('en')
  })
})

describe('UI strings', () => {
  it('are filled in for every language', () => {
    for (const language of languages) {
      for (const [key, value] of Object.entries(UI_STRINGS[language])) {
        expect(value.trim().length, `${language}.${key}`).toBeGreaterThan(0)
      }
    }
  })
})
