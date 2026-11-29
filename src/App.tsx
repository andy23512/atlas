import { useCallback, useState } from 'react'
import type { RoadmapItem } from './data/roadmap'
import { LANGUAGES, isLanguage } from './i18n/languages'
import { useLanguage } from './i18n/LanguageContext'
import { RoadmapSection } from './components/RoadmapSection'
import { RoadmapDetailPanel } from './components/RoadmapDetailPanel'
import './App.css'

function App() {
  const { language, setLanguage, strings, roadmap } = useLanguage()
  const [selected, setSelected] = useState<RoadmapItem | null>(null)
  const closePanel = useCallback(() => setSelected(null), [])

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-title-row">
          <h1>Atlas</h1>
          <select
            className="app-language"
            aria-label={strings.language}
            value={language}
            onChange={(e) => {
              if (isLanguage(e.target.value)) setLanguage(e.target.value)
            }}
          >
            {LANGUAGES.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <p className="app-subtitle">{strings.subtitle}</p>
      </header>
      <main className="app-roadmap">
        {roadmap.map((section) => (
          <RoadmapSection
            key={section.title}
            section={section}
            onOpenItem={setSelected}
          />
        ))}
      </main>
      <footer className="app-footer">
        <a
          href="https://github.com/andy23512/atlas"
          target="_blank"
          rel="noopener"
        >
          {strings.sourceOnGitHub}
        </a>
      </footer>
      <RoadmapDetailPanel item={selected} onClose={closePanel} />
    </div>
  )
}

export default App
