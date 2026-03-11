import { useState, useEffect } from 'react'
import { ALL_HEROES, MAPS } from './data/data'
import TabMapy from './components/TabMapy'
import TabHrdinove from './components/TabHrdinove'
import TabKompy from './components/TabKompy'
import TabDraft from './components/TabDraft'
import './App.css'

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000)
    return () => clearTimeout(t)
  }, [onDone])
  return <div className="toast">{message}</div>
}

export default function App() {
  const [activeTab, setActiveTab] = useState('mapy')
  const [selectedMap, setSelectedMap] = useState(null)
  const [draftSlots, setDraftSlots] = useState([null, null, null, null, null])
  const [ownedHeroes, setOwnedHeroes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hots_owned') || '[]')
    } catch { return [] }
  })
  const [compositions, setCompositions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hots_compositions') || '[]')
    } catch { return [] }
  })
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem('hots_owned', JSON.stringify(ownedHeroes))
  }, [ownedHeroes])

  useEffect(() => {
    localStorage.setItem('hots_compositions', JSON.stringify(compositions))
  }, [compositions])

  function addToDraft(hero) {
    setDraftSlots(prev => {
      if (prev.some(h => h?.name === hero.name)) {
        setToast(`${hero.name} je uz v draftu`)
        return prev
      }
      const emptyIdx = prev.findIndex(h => h === null)
      if (emptyIdx === -1) {
        setToast('Draft je plny (5/5)')
        return prev
      }
      const next = [...prev]
      next[emptyIdx] = hero
      setToast(`${hero.name} pridan/a do draftu`)
      return next
    })
  }

  function removeFromDraft(idx) {
    setDraftSlots(prev => {
      const next = [...prev]
      next[idx] = null
      return next
    })
  }

  function clearDraft() {
    setDraftSlots([null, null, null, null, null])
    setToast('Draft vycisten')
  }

  function toggleOwned(heroName) {
    setOwnedHeroes(prev =>
      prev.includes(heroName)
        ? prev.filter(n => n !== heroName)
        : [...prev, heroName]
    )
  }

  function loadCompToDraft(comp) {
    const heroes = comp.heroes.map(name => ALL_HEROES.find(h => h.name === name)).filter(Boolean)
    const slots = [null, null, null, null, null]
    heroes.slice(0, 5).forEach((h, i) => { slots[i] = h })
    setDraftSlots(slots)
    setToast(`Kompa "${comp.name}" nactena do draftu`)
  }

  const draftCount = draftSlots.filter(Boolean).length

  const tabs = [
    { id: 'mapy', label: 'Mapy' },
    { id: 'hrdinove', label: 'Hrdinove' },
    { id: 'kompy', label: 'Kompy' },
    { id: 'draft', label: 'Draft', badge: draftCount > 0 ? draftCount : null },
  ]

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__logo">
            <span className="logo-icon">*</span>
            <span className="logo-title">HotS Pick Helper</span>
          </div>
          <div className="app-header__sub">Heroes of the Storm -- Draft &amp; Map Advisor</div>
        </div>
      </header>

      <nav className="tab-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn${activeTab === tab.id ? ' tab-btn--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            {tab.badge != null && (
              <span className="tab-badge">{tab.badge}</span>
            )}
          </button>
        ))}
      </nav>

      <main className="app-main">
        {activeTab === 'mapy' && (
          <TabMapy
            maps={MAPS}
            heroes={ALL_HEROES}
            selectedMap={selectedMap}
            setSelectedMap={setSelectedMap}
            ownedHeroes={ownedHeroes}
            draftSlots={draftSlots}
            addToDraft={addToDraft}
          />
        )}
        {activeTab === 'hrdinove' && (
          <TabHrdinove
            heroes={ALL_HEROES}
            ownedHeroes={ownedHeroes}
            toggleOwned={toggleOwned}
            draftSlots={draftSlots}
            addToDraft={addToDraft}
          />
        )}
        {activeTab === 'kompy' && (
          <TabKompy
            heroes={ALL_HEROES}
            compositions={compositions}
            setCompositions={setCompositions}
            selectedMap={selectedMap}
            loadCompToDraft={loadCompToDraft}
          />
        )}
        {activeTab === 'draft' && (
          <TabDraft
            draftSlots={draftSlots}
            removeFromDraft={removeFromDraft}
            clearDraft={clearDraft}
            selectedMap={selectedMap}
            heroes={ALL_HEROES}
            ownedHeroes={ownedHeroes}
            addToDraft={addToDraft}
          />
        )}
      </main>

      {toast && (
        <Toast
          message={toast}
          onDone={() => setToast(null)}
        />
      )}
    </div>
  )
}
