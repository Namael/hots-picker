import { useState, useEffect, useMemo } from 'react'
import './App.css'
import { MAPS, ROLES, ROLE_ICONS, getHeroPortraitUrl } from './data/data.js'
import icyVeinsMaps from './data/icy-veins-maps.json'

// ─── helpers ───────────────────────────────────────────────────────────────

const ALL_HEROES = Object.entries(icyVeinsMaps).map(([name, data]) => ({
  name,
  role: data.role,
  slug: name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''),
  portrait: getHeroPortraitUrl(name),
}))

function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : defaultValue
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }, [key, value])

  return [value, setValue]
}

// ─── HeroCard ───────────────────────────────────────────────────────────────

function HeroCard({ hero, isOwned, onClick, small = false, showCheck = false, onToggleOwned }) {
  return (
    <div
      className={`hero-card ${isOwned ? 'owned' : ''} ${small ? 'hero-card--small' : ''}`}
      onClick={onClick}
      title={hero.name}
    >
      <div className="hero-card__portrait">
        <img
          src={hero.portrait}
          alt={hero.name}
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
        {showCheck && (
          <button
            className={`hero-card__toggle ${isOwned ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              onToggleOwned && onToggleOwned(hero.name)
            }}
            title={isOwned ? 'Odebrat z týmu' : 'Přidat do týmu'}
          >
            {isOwned ? '★' : '☆'}
          </button>
        )}
      </div>
      <div className="hero-card__info">
        <span className="hero-card__name">{hero.name}</span>
        <span className="hero-card__role">{ROLE_ICONS[hero.role]} {hero.role}</span>
      </div>
    </div>
  )
}

// ─── Tab: Mapy ──────────────────────────────────────────────────────────────

function TabMapy({ teamRoster, onAddToDraft }) {
  const [selectedMap, setSelectedMap] = useState(null)

  function getHeroesForMap(mapName, tier) {
    return ALL_HEROES.filter((h) => {
      const data = icyVeinsMaps[h.name]
      if (!data) return false
      return data[tier]?.includes(mapName)
    })
  }

  return (
    <div className="tab-mapy">
      <div className="maps-grid">
        {MAPS.map((map) => (
          <div
            key={map.id}
            className={`map-card ${selectedMap?.id === map.id ? 'map-card--active' : ''}`}
            onClick={() => setSelectedMap(selectedMap?.id === map.id ? null : map)}
            style={{ '--map-bg': `url(${map.image})` }}
          >
            <div className="map-card__overlay">
              <span className="map-card__name">{map.name}</span>
              <span className="map-card__objective">{map.objective}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedMap && (
        <div className="map-detail">
          <div className="map-detail__header">
            <img src={selectedMap.image} alt={selectedMap.name} className="map-detail__image" />
            <div className="map-detail__info">
              <h2>{selectedMap.name}</h2>
              <div className="map-detail__objective">{selectedMap.objective}</div>
              <p className="map-detail__desc">{selectedMap.description}</p>
            </div>
          </div>

          <div className="map-detail__tiers">
            {[
              { key: 'stronger', label: 'Silní', cls: 'tier--strong' },
              { key: 'average', label: 'Průměrní', cls: 'tier--avg' },
              { key: 'weaker', label: 'Slabí', cls: 'tier--weak' },
            ].map(({ key, label, cls }) => {
              const heroes = getHeroesForMap(selectedMap.name, key)
              return (
                <div key={key} className={`tier-col ${cls}`}>
                  <h3 className="tier-col__title">{label} ({heroes.length})</h3>
                  <div className="tier-col__heroes">
                    {heroes.map((hero) => (
                      <HeroCard
                        key={hero.name}
                        hero={hero}
                        isOwned={teamRoster.includes(hero.name)}
                        small
                        onClick={() => onAddToDraft(hero)}
                      />
                    ))}
                    {heroes.length === 0 && (
                      <span className="tier-col__empty">Žádná data</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Tab: Hrdinové ──────────────────────────────────────────────────────────

function TabHrdinove({ teamRoster, onToggleOwned }) {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('Vše')

  const filtered = useMemo(() => {
    return ALL_HEROES.filter((h) => {
      const matchSearch = h.name.toLowerCase().includes(search.toLowerCase())
      const matchRole = roleFilter === 'Vše' || h.role === roleFilter
      return matchSearch && matchRole
    })
  }, [search, roleFilter])

  const grouped = useMemo(() => {
    const groups = {}
    ROLES.forEach((role) => {
      groups[role] = filtered.filter((h) => h.role === role)
    })
    return groups
  }, [filtered])

  return (
    <div className="tab-hrdinove">
      <div className="hrdinove-filters">
        <input
          className="search-input"
          type="text"
          placeholder="Hledat hrdinu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="role-filters">
          {['Vše', ...ROLES].map((role) => (
            <button
              key={role}
              className={`role-btn ${roleFilter === role ? 'active' : ''}`}
              onClick={() => setRoleFilter(role)}
            >
              {role !== 'Vše' ? ROLE_ICONS[role] + ' ' : ''}{role}
            </button>
          ))}
        </div>
      </div>

      <div className="hrdinove-owned-count">
        Vlastní hrdinové: <strong>{teamRoster.length}</strong> / {ALL_HEROES.length}
      </div>

      {ROLES.map((role) => {
        const heroes = grouped[role]
        if (!heroes || heroes.length === 0) return null
        if (roleFilter !== 'Vše' && roleFilter !== role) return null
        return (
          <div key={role} className="role-group">
            <h3 className="role-group__title">
              {ROLE_ICONS[role]} {role} ({heroes.length})
            </h3>
            <div className="heroes-grid">
              {heroes.map((hero) => (
                <HeroCard
                  key={hero.name}
                  hero={hero}
                  isOwned={teamRoster.includes(hero.name)}
                  showCheck
                  onToggleOwned={onToggleOwned}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Tab: Draft ─────────────────────────────────────────────────────────────

function TabDraft({ draftSlots, onRemove, onClear }) {
  const roleCounts = useMemo(() => {
    const counts = {}
    ROLES.forEach((r) => (counts[r] = 0))
    draftSlots.forEach((h) => {
      if (h && counts[h.role] !== undefined) counts[h.role]++
    })
    return counts
  }, [draftSlots])

  const filledCount = draftSlots.filter(Boolean).length

  return (
    <div className="tab-draft">
      <div className="draft-header">
        <h2>Sestavení ({filledCount}/5)</h2>
        <button className="btn-clear" onClick={onClear} disabled={filledCount === 0}>
          Vyčistit
        </button>
      </div>

      <div className="draft-slots">
        {Array.from({ length: 5 }, (_, i) => {
          const hero = draftSlots[i]
          return (
            <div key={i} className={`draft-slot ${hero ? 'draft-slot--filled' : ''}`}>
              {hero ? (
                <>
                  <img src={hero.portrait} alt={hero.name} className="draft-slot__portrait"
                    onError={(e) => { e.target.style.display = 'none' }} />
                  <div className="draft-slot__info">
                    <span className="draft-slot__name">{hero.name}</span>
                    <span className="draft-slot__role">{ROLE_ICONS[hero.role]} {hero.role}</span>
                  </div>
                  <button className="draft-slot__remove" onClick={() => onRemove(i)}>✕</button>
                </>
              ) : (
                <span className="draft-slot__empty">Slot {i + 1}</span>
              )}
            </div>
          )
        })}
      </div>

      <div className="draft-composition">
        <h3>Složení týmu</h3>
        <div className="role-balance">
          {ROLES.map((role) => (
            <div key={role} className={`role-bar ${roleCounts[role] > 0 ? 'role-bar--active' : ''}`}>
              <span className="role-bar__icon">{ROLE_ICONS[role]}</span>
              <span className="role-bar__name">{role}</span>
              <span className="role-bar__count">{roleCounts[role]}</span>
            </div>
          ))}
        </div>
      </div>

      {filledCount === 0 && (
        <div className="draft-hint">
          Klikni na hrdinu v detailu mapy pro přidání do draftu.
        </div>
      )}

      {filledCount === 5 && (
        <div className="draft-complete">
          Tým je kompletní! 5/5 hrdinů vybráno.
        </div>
      )}
    </div>
  )
}

// ─── App ────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState('mapy')
  const [teamRoster, setTeamRoster] = useLocalStorage('hots_team_roster', [])
  const [draftSlots, setDraftSlots] = useState(Array(5).fill(null))

  function toggleOwned(heroName) {
    setTeamRoster((prev) =>
      prev.includes(heroName) ? prev.filter((n) => n !== heroName) : [...prev, heroName]
    )
  }

  function addToDraft(hero) {
    setDraftSlots((prev) => {
      // Don't add if already in draft
      if (prev.some((h) => h?.name === hero.name)) return prev
      const emptyIdx = prev.findIndex((h) => h === null)
      if (emptyIdx === -1) return prev // Full
      const next = [...prev]
      next[emptyIdx] = hero
      return next
    })
    setActiveTab('draft')
  }

  function removeFromDraft(idx) {
    setDraftSlots((prev) => {
      const next = [...prev]
      next[idx] = null
      return next
    })
  }

  function clearDraft() {
    setDraftSlots(Array(5).fill(null))
  }

  const tabs = [
    { id: 'mapy', label: '🗺️ Mapy' },
    { id: 'hrdinove', label: '🦸 Hrdinové' },
    { id: 'draft', label: '⚔️ Draft' },
  ]

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__title">
          <span className="app-header__logo">⚡</span>
          HotS Pick Helper
        </div>
        <div className="app-header__draft-count">
          {draftSlots.filter(Boolean).length > 0 && (
            <span className="draft-badge">{draftSlots.filter(Boolean).length}/5</span>
          )}
        </div>
      </header>

      <nav className="tab-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="app-content">
        {activeTab === 'mapy' && (
          <TabMapy teamRoster={teamRoster} onAddToDraft={addToDraft} />
        )}
        {activeTab === 'hrdinove' && (
          <TabHrdinove teamRoster={teamRoster} onToggleOwned={toggleOwned} />
        )}
        {activeTab === 'draft' && (
          <TabDraft draftSlots={draftSlots} onRemove={removeFromDraft} onClear={clearDraft} />
        )}
      </main>
    </div>
  )
}
