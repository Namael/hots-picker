import { ROLE_COLORS } from '../data/data'

function MiniDraft({ draftSlots }) {
  if (!draftSlots.some(Boolean)) return null
  const count = draftSlots.filter(Boolean).length
  return (
    <div className="mini-draft">
      <div className="mini-draft__title">Draft ({count}/5)</div>
      <div className="mini-draft__slots">
        {draftSlots.map((h, i) => (
          <div key={i} className="mini-draft__slot">
            {h ? (
              <img
                src={h.portrait}
                title={h.name}
                alt={h.name}
                onError={e => { e.target.style.display = 'none' }}
              />
            ) : (
              <span className="mini-draft__empty">{i + 1}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function HeroCard({ hero, isOwned, inDraft, onAdd }) {
  const borderColor = ROLE_COLORS[hero.role] || '#555'
  return (
    <div
      className={`map-hero-card${isOwned ? ' map-hero-card--owned' : ''}${inDraft ? ' map-hero-card--draft' : ''}`}
      style={{ '--role-color': borderColor }}
      title={`${hero.name} — ${hero.role}`}
    >
      <div className="map-hero-card__portrait">
        <img
          src={hero.portrait}
          alt={hero.name}
          onError={e => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        <div className="map-hero-card__fallback" style={{ display: 'none' }}>
          {hero.name.charAt(0)}
        </div>
        {inDraft && <div className="map-hero-card__draft-badge">Draft</div>}
        {isOwned && !inDraft && <div className="map-hero-card__owned-badge">Vlastnim</div>}
      </div>
      <div className="map-hero-card__info">
        <div className="map-hero-card__name">{hero.name}</div>
        <div className="map-hero-card__role" style={{ color: borderColor }}>{hero.role}</div>
        <div className="map-hero-card__actions">
          <button
            className={`btn-add-draft${inDraft ? ' btn-add-draft--active' : ''}`}
            onClick={() => onAdd(hero)}
            title={inDraft ? 'Jiz v draftu' : 'Pridat do draftu'}
          >
            {inDraft ? 'V draftu' : '+ Draft'}
          </button>
          <a
            href={hero.guideUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-guide"
            title="Icy Veins guide"
          >
            Guide
          </a>
        </div>
      </div>
    </div>
  )
}

export default function TabMapy({ maps, heroes, selectedMap, setSelectedMap, ownedHeroes, draftSlots, addToDraft }) {
  const mapHeroes = selectedMap
    ? selectedMap.strongHeroes
        .map(name => heroes.find(h => h.name === name))
        .filter(Boolean)
    : []

  return (
    <div className="tab-mapy">
      <div className="maps-grid">
        {maps.map(map => (
          <div
            key={map.id}
            className={`map-card${selectedMap?.id === map.id ? ' map-card--selected' : ''}`}
            onClick={() => setSelectedMap(selectedMap?.id === map.id ? null : map)}
          >
            <div className="map-card__bg">
              <img
                src={map.image}
                alt={map.name}
                onError={e => { e.target.style.display = 'none' }}
              />
              <div className="map-card__overlay" />
            </div>
            <div className="map-card__content">
              <div className="map-card__name">{map.name}</div>
            </div>
          </div>
        ))}
      </div>

      {selectedMap && (
        <div className="map-detail">
          <div className="map-detail__header">
            <div className="map-detail__title">{selectedMap.name}</div>
            <div className="map-detail__actions">
              <a
                href={selectedMap.guideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--gold"
              >
                Precist map guide na Icy Veins
              </a>
              <button className="btn btn--outline" onClick={() => setSelectedMap(null)}>
                Zavrit
              </button>
            </div>
          </div>

          <MiniDraft draftSlots={draftSlots} />

          <p className="map-detail__desc">{selectedMap.description}</p>

          <div className="map-detail__section-title">Silni hrdinove na teto mape</div>
          <div className="map-heroes-grid">
            {mapHeroes.map(hero => (
              <HeroCard
                key={hero.name}
                hero={hero}
                isOwned={ownedHeroes.includes(hero.name)}
                inDraft={draftSlots.some(h => h?.name === hero.name)}
                onAdd={addToDraft}
              />
            ))}
            {mapHeroes.length === 0 && (
              <div className="empty-state">Zadni silni hrdinove nenalezeni.</div>
            )}
          </div>
        </div>
      )}

      {!selectedMap && (
        <div className="map-placeholder">
          <div className="map-placeholder__icon">?</div>
          <div className="map-placeholder__text">Vyber mapu pro zobrazeni doporucenych hrdinu</div>
        </div>
      )}
    </div>
  )
}
