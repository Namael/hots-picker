import { useState } from 'react'
import { ROLES, ROLE_COLORS } from '../data/data'

function HeroCard({ hero, isOwned, inDraft, onToggleOwned, onAddDraft }) {
  const borderColor = ROLE_COLORS[hero.role] || '#555'
  return (
    <div
      className={`hero-card${isOwned ? ' hero-card--owned' : ''}${inDraft ? ' hero-card--draft' : ''}`}
      style={{ '--role-color': borderColor }}
    >
      <div className="hero-card__portrait">
        <img
          src={hero.portrait}
          alt={hero.name}
          loading="lazy"
          onError={e => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        <div className="hero-card__fallback" style={{ display: 'none' }}>
          {hero.name.charAt(0)}
        </div>
        {inDraft && <div className="hero-card__badge hero-card__badge--draft">Draft</div>}
        {isOwned && !inDraft && <div className="hero-card__badge hero-card__badge--owned">Vlastnim</div>}
      </div>
      <div className="hero-card__body">
        <div className="hero-card__name">{hero.name}</div>
        <div className="hero-card__role" style={{ color: borderColor }}>{hero.role}</div>
        <div className="hero-card__actions">
          <button
            className={`btn-small${isOwned ? ' btn-small--active' : ''}`}
            onClick={() => onToggleOwned(hero.name)}
            title={isOwned ? 'Odznacit jako vlastneneho' : 'Oznacit jako vlastneneho'}
          >
            {isOwned ? 'Vlastnim' : 'Vlastnim?'}
          </button>
          <button
            className={`btn-small btn-small--teal${inDraft ? ' btn-small--in-draft' : ''}`}
            onClick={() => onAddDraft(hero)}
            title={inDraft ? 'Jiz v draftu' : 'Pridat do draftu'}
          >
            {inDraft ? 'V draftu' : '+ Draft'}
          </button>
        </div>
        <a
          href={hero.guideUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-card__guide-link"
          title="Icy Veins guide"
        >
          Icy Veins Guide
        </a>
      </div>
    </div>
  )
}

export default function TabHrdinove({ heroes, ownedHeroes, toggleOwned, draftSlots, addToDraft }) {
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterOwned, setFilterOwned] = useState(false)

  const filtered = heroes.filter(h => {
    if (filterOwned && !ownedHeroes.includes(h.name)) return false
    if (filterRole !== 'all' && h.role !== filterRole) return false
    if (search && !h.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="tab-hrdinove">
      <div className="heroes-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Hledat hrdinu..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="filter-select"
          value={filterRole}
          onChange={e => setFilterRole(e.target.value)}
        >
          <option value="all">Vsechny role</option>
          {ROLES.map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <button
          className={`btn btn--small${filterOwned ? ' btn--active' : ''}`}
          onClick={() => setFilterOwned(v => !v)}
        >
          {filterOwned ? 'Jen vlastneni' : 'Vsichni hrdinove'}
        </button>
      </div>

      <div className="heroes-count">
        {filtered.length} hrdinu / {heroes.length} celkem
        {ownedHeroes.length > 0 && ` (${ownedHeroes.length} vlastneno)`}
      </div>

      <div className="heroes-grid">
        {filtered.map(hero => (
          <HeroCard
            key={hero.name}
            hero={hero}
            isOwned={ownedHeroes.includes(hero.name)}
            inDraft={draftSlots.some(h => h?.name === hero.name)}
            onToggleOwned={toggleOwned}
            onAddDraft={addToDraft}
          />
        ))}
        {filtered.length === 0 && (
          <div className="empty-state">Zadni hrdinove nenalezeni.</div>
        )}
      </div>
    </div>
  )
}
