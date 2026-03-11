import { useState } from 'react'
import { ROLE_COLORS } from '../data/data'

function DraftSlot({ slot, index, onRemove }) {
  return (
    <div className={`draft-slot${slot ? ' draft-slot--filled' : ''}`}>
      <div className="draft-slot__num">{index + 1}</div>
      {slot ? (
        <>
          <div className="draft-slot__portrait">
            <img
              src={slot.portrait}
              alt={slot.name}
              onError={e => { e.target.style.display = 'none' }}
            />
          </div>
          <div className="draft-slot__info">
            <div className="draft-slot__name">{slot.name}</div>
            <div
              className="draft-slot__role"
              style={{ color: ROLE_COLORS[slot.role] || '#aaa' }}
            >
              {slot.role}
            </div>
            <a
              href={slot.guideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="draft-slot__guide"
            >
              Icy Veins Guide
            </a>
          </div>
          <button
            className="draft-slot__remove"
            onClick={() => onRemove(index)}
            title="Odebrat z draftu"
          >
            x
          </button>
        </>
      ) : (
        <div className="draft-slot__empty">Prazdny slot</div>
      )}
    </div>
  )
}

function MapStrengthBadge({ hero, selectedMap }) {
  if (!selectedMap) return null
  const isStrong = selectedMap.strongHeroes?.includes(hero.name)
  if (!isStrong) return null
  return (
    <span className="strength-badge strength-badge--strong" title={`Silny na ${selectedMap.name}`}>
      Silny
    </span>
  )
}

export default function TabDraft({ draftSlots, removeFromDraft, clearDraft, selectedMap, heroes, ownedHeroes, addToDraft }) {
  const [search, setSearch] = useState('')
  const [filterOwned, setFilterOwned] = useState(false)

  const draftCount = draftSlots.filter(Boolean).length
  const draftHeroes = draftSlots.filter(Boolean)

  // Suggest heroes: strong on current map that aren't in draft
  const suggestions = selectedMap
    ? heroes
        .filter(h => selectedMap.strongHeroes?.includes(h.name))
        .filter(h => !draftSlots.some(s => s?.name === h.name))
    : []

  const filteredHeroes = heroes.filter(h => {
    if (filterOwned && !ownedHeroes.includes(h.name)) return false
    if (search && !h.name.toLowerCase().includes(search.toLowerCase())) return false
    if (draftSlots.some(s => s?.name === h.name)) return false
    return true
  })

  // Role breakdown of current draft
  const roleCounts = draftHeroes.reduce((acc, h) => {
    acc[h.role] = (acc[h.role] || 0) + 1
    return acc
  }, {})

  return (
    <div className="tab-draft">
      <div className="draft-header">
        <div className="draft-title">
          Aktualni Draft
          <span className="draft-count">{draftCount}/5</span>
        </div>
        {draftCount > 0 && (
          <button className="btn btn--danger btn--small" onClick={clearDraft}>
            Vycistit draft
          </button>
        )}
      </div>

      <div className="draft-slots">
        {draftSlots.map((slot, i) => (
          <DraftSlot
            key={i}
            slot={slot}
            index={i}
            onRemove={removeFromDraft}
          />
        ))}
      </div>

      {draftCount > 0 && (
        <div className="draft-analysis">
          <div className="draft-analysis__title">Slozeni tymu</div>
          <div className="draft-roles">
            {Object.entries(roleCounts).map(([role, count]) => (
              <span
                key={role}
                className="role-chip"
                style={{ borderColor: ROLE_COLORS[role] || '#555', color: ROLE_COLORS[role] || '#aaa' }}
              >
                {role} x{count}
              </span>
            ))}
          </div>
          {selectedMap && (
            <div className="draft-map-context">
              <span className="draft-map-label">Mapa: </span>
              <span className="draft-map-name">{selectedMap.name}</span>
              <span className="draft-map-strong">
                {draftHeroes.filter(h => selectedMap.strongHeroes?.includes(h.name)).length} silnych hrdinu na teto mape
              </span>
            </div>
          )}
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="draft-suggestions">
          <div className="draft-suggestions__title">Doporuceni pro {selectedMap.name}:</div>
          <div className="draft-suggestions__list">
            {suggestions.slice(0, 6).map(hero => (
              <button
                key={hero.name}
                className="suggestion-chip"
                onClick={() => addToDraft(hero)}
                title={`${hero.name} — ${hero.role}`}
              >
                <img
                  src={hero.portrait}
                  alt={hero.name}
                  onError={e => { e.target.style.display = 'none' }}
                />
                <span>{hero.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {draftCount < 5 && (
        <div className="draft-picker">
          <div className="draft-picker__title">Pridat do draftu</div>
          <div className="draft-picker__toolbar">
            <input
              type="text"
              className="search-input"
              placeholder="Hledat hrdinu..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button
              className={`btn btn--small${filterOwned ? ' btn--active' : ''}`}
              onClick={() => setFilterOwned(v => !v)}
            >
              {filterOwned ? 'Jen vlastneni' : 'Vsichni'}
            </button>
          </div>
          <div className="draft-picker__grid">
            {filteredHeroes.map(hero => (
              <button
                key={hero.name}
                className="pick-chip"
                onClick={() => addToDraft(hero)}
                title={`${hero.name} — ${hero.role}`}
              >
                <img
                  src={hero.portrait}
                  alt={hero.name}
                  onError={e => { e.target.style.display = 'none' }}
                />
                <span className="pick-chip__name">{hero.name}</span>
                {selectedMap?.strongHeroes?.includes(hero.name) && (
                  <span className="pick-chip__strong" title="Silny na aktualni mape">S</span>
                )}
                {ownedHeroes.includes(hero.name) && (
                  <span className="pick-chip__owned" title="Vlastnim">V</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {draftCount === 5 && (
        <div className="draft-full">
          Draft je plny! Odeber hrdinu pro dalsi zmeny.
        </div>
      )}
    </div>
  )
}
