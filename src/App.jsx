import { useState, useMemo } from 'react'
import { MAPS, HEROES, ROLES, TIER_ORDER } from './data/data.js'
import './App.css'

const TIER_COLORS = {
  S: { bg: '#f59e0b', text: '#000' },
  A: { bg: '#3b82f6', text: '#fff' },
  B: { bg: '#6b7280', text: '#fff' },
  C: { bg: '#374151', text: '#9ca3af' },
}

function TierBadge({ tier }) {
  const colors = TIER_COLORS[tier] || TIER_COLORS.C
  return (
    <span
      className="tier-badge"
      style={{ background: colors.bg, color: colors.text }}
    >
      {tier}
    </span>
  )
}

function HeroCard({ hero, rating }) {
  return (
    <div className="hero-card">
      <span className="hero-icon">{hero.icon}</span>
      <span className="hero-name">{hero.name}</span>
      <TierBadge tier={rating} />
    </div>
  )
}

function MapView() {
  const [selectedMap, setSelectedMap] = useState(MAPS[0])
  const [showB, setShowB] = useState(false)

  const herosByRole = useMemo(() => {
    if (!selectedMap) return {}
    const result = {}
    for (const role of ROLES) {
      const heroes = HEROES
        .filter(h => h.role === role)
        .map(h => ({ ...h, rating: h.mapRatings[selectedMap.id] || 'C' }))
        .filter(h => showB ? h.rating !== 'C' : (h.rating === 'S' || h.rating === 'A'))
        .sort((a, b) => TIER_ORDER[a.rating] - TIER_ORDER[b.rating])
      if (heroes.length > 0) result[role] = heroes
    }
    return result
  }, [selectedMap, showB])

  return (
    <div className="map-view">
      <div className="section-label">Vyberte mapu</div>
      <div className="map-grid">
        {MAPS.map(map => (
          <button
            key={map.id}
            className={`map-card ${selectedMap?.id === map.id ? 'selected' : ''}`}
            onClick={() => setSelectedMap(map)}
          >
            <span className="map-card-name">{map.name}</span>
            <span className="map-card-obj">{map.objective}</span>
          </button>
        ))}
      </div>

      {selectedMap && (
        <div className="map-detail">
          <div className="map-info">
            <h2 className="map-title">{selectedMap.name}</h2>
            <div className="map-meta">
              <span className="map-obj-label">Cil: </span>
              <span className="map-obj-value">{selectedMap.objective}</span>
            </div>
            <p className="map-notes">{selectedMap.notes}</p>
          </div>

          <div className="filter-bar">
            <span className="filter-label">Doporuceni hrdine:</span>
            <button
              className={`toggle-btn ${showB ? 'active' : ''}`}
              onClick={() => setShowB(v => !v)}
            >
              {showB ? 'Skryt B tier' : 'Zobrazit B tier'}
            </button>
          </div>

          <div className="roles-section">
            {ROLES.map(role => {
              const heroes = herosByRole[role]
              if (!heroes || heroes.length === 0) return null
              return (
                <div key={role} className="role-group">
                  <h3 className="role-title">{role}</h3>
                  <div className="heroes-list">
                    {heroes.map(h => (
                      <HeroCard key={h.id} hero={h} rating={h.rating} />
                    ))}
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

function HeroView() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('Vse')
  const [selectedHero, setSelectedHero] = useState(null)

  const filteredHeroes = useMemo(() => {
    return HEROES.filter(h => {
      const matchSearch = h.name.toLowerCase().includes(search.toLowerCase())
      const matchRole = roleFilter === 'Vse' || h.role === roleFilter
      return matchSearch && matchRole
    })
  }, [search, roleFilter])

  const mapRatingsForHero = useMemo(() => {
    if (!selectedHero) return []
    return MAPS.map(map => ({
      map,
      rating: selectedHero.mapRatings[map.id] || 'C'
    })).sort((a, b) => TIER_ORDER[a.rating] - TIER_ORDER[b.rating])
  }, [selectedHero])

  return (
    <div className="hero-view">
      <div className="hero-filters">
        <input
          className="search-input"
          type="text"
          placeholder="Hledat hrdinu..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="role-filters">
          {['Vse', ...ROLES].map(role => (
            <button
              key={role}
              className={`role-filter-btn ${roleFilter === role ? 'active' : ''}`}
              onClick={() => setRoleFilter(role)}
            >
              {role === 'Vse' ? 'Vse' : role}
            </button>
          ))}
        </div>
      </div>

      <div className="hero-grid">
        {filteredHeroes.map(hero => (
          <button
            key={hero.id}
            className={`hero-select-card ${selectedHero?.id === hero.id ? 'selected' : ''}`}
            onClick={() => setSelectedHero(hero)}
          >
            <span className="hero-icon-lg">{hero.icon}</span>
            <span className="hero-name-small">{hero.name}</span>
            <span className="hero-role-badge">{hero.role}</span>
          </button>
        ))}
      </div>

      {selectedHero && (
        <div className="hero-detail">
          <h2 className="hero-detail-title">
            {selectedHero.icon} {selectedHero.name}
            <span className="hero-detail-role"> — {selectedHero.role}</span>
          </h2>
          <div className="map-ratings-grid">
            {mapRatingsForHero.map(({ map, rating }) => (
              <div key={map.id} className="map-rating-row">
                <div className="map-rating-name">{map.name}</div>
                <div className="map-rating-obj">{map.objective}</div>
                <TierBadge tier={rating} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState('maps')

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="app-logo">
            <span className="logo-icon">⚔️</span>
            <span className="app-title">HotS Pick Helper</span>
          </div>
          <nav className="tab-nav">
            <button
              className={`tab-btn ${tab === 'maps' ? 'active' : ''}`}
              onClick={() => setTab('maps')}
            >
              Mapy
            </button>
            <button
              className={`tab-btn ${tab === 'heroes' ? 'active' : ''}`}
              onClick={() => setTab('heroes')}
            >
              Hrdinove
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {tab === 'maps' ? <MapView /> : <HeroView />}
      </main>
    </div>
  )
}
