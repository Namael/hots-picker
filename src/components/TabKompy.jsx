import { useState } from 'react'

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function mapCompatibility(comp, selectedMap) {
  if (!selectedMap) return null
  const strong = selectedMap.strongHeroes || []
  const count = comp.heroes.filter(name => strong.includes(name)).length
  if (count >= 3) return { label: 'Silna', cls: 'compat--strong', icon: 'S' }
  if (count >= 1) return { label: 'OK', cls: 'compat--ok', icon: 'O' }
  return { label: 'Slaba', cls: 'compat--weak', icon: 'W' }
}

function HeroSlotPicker({ value, heroes, onChange, usedNames, slotIdx }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')

  const filtered = heroes.filter(h => {
    if (usedNames.includes(h.name) && h.name !== value) return false
    if (q && !h.name.toLowerCase().includes(q.toLowerCase())) return false
    return true
  })

  const selected = heroes.find(h => h.name === value)

  return (
    <div className="hero-slot-picker">
      <button
        type="button"
        className={`hero-slot-btn${value ? ' hero-slot-btn--filled' : ''}`}
        onClick={() => setOpen(o => !o)}
        title={value || `Slot ${slotIdx + 1}`}
      >
        {selected ? (
          <span className="hero-slot-btn__portrait">
            <img
              src={selected.portrait}
              alt={selected.name}
              onError={e => { e.target.style.display = 'none' }}
            />
            <span className="hero-slot-btn__name">{selected.name}</span>
          </span>
        ) : (
          <span className="hero-slot-btn__empty">+ Slot {slotIdx + 1}</span>
        )}
      </button>

      {open && (
        <div className="hero-slot-dropdown">
          <input
            autoFocus
            type="text"
            className="search-input search-input--small"
            placeholder="Hledat..."
            value={q}
            onChange={e => setQ(e.target.value)}
            onClick={e => e.stopPropagation()}
          />
          {value && (
            <button
              type="button"
              className="hero-slot-option hero-slot-option--clear"
              onClick={() => { onChange(''); setOpen(false); setQ('') }}
            >
              -- Odebrat --
            </button>
          )}
          <div className="hero-slot-list">
            {filtered.map(h => (
              <button
                type="button"
                key={h.name}
                className={`hero-slot-option${h.name === value ? ' hero-slot-option--active' : ''}`}
                onClick={() => { onChange(h.name); setOpen(false); setQ('') }}
              >
                <img
                  src={h.portrait}
                  alt={h.name}
                  onError={e => { e.target.style.display = 'none' }}
                />
                <span>{h.name}</span>
                <small>{h.role}</small>
              </button>
            ))}
            {filtered.length === 0 && <div className="hero-slot-empty">Zadni hrdinove</div>}
          </div>
        </div>
      )}
    </div>
  )
}

function CompForm({ heroes, onSave, onCancel, initial }) {
  const [name, setName] = useState(initial?.name || '')
  const [notes, setNotes] = useState(initial?.notes || '')
  const [heroSlots, setHeroSlots] = useState(
    initial?.heroes
      ? [...initial.heroes, '', '', '', ''].slice(0, 5)
      : ['', '', '', '', '']
  )

  const usedNames = heroSlots.filter(Boolean)

  function setSlot(idx, val) {
    setHeroSlots(prev => {
      const next = [...prev]
      next[idx] = val
      return next
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    const filledHeroes = heroSlots.filter(Boolean)
    onSave({
      id: initial?.id || generateId(),
      name: name.trim(),
      notes: notes.trim(),
      heroes: filledHeroes,
    })
  }

  return (
    <form className="comp-form" onSubmit={handleSubmit}>
      <div className="comp-form__field">
        <label>Nazev kompy</label>
        <input
          type="text"
          className="text-input"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Napr. Dive comp, Sustain comp..."
          required
        />
      </div>
      <div className="comp-form__field">
        <label>Poznamky</label>
        <textarea
          className="text-input text-input--area"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Strategie, coordina..."
          rows={2}
        />
      </div>
      <div className="comp-form__field">
        <label>Hrdinove (5 slotu)</label>
        <div className="hero-slots-row">
          {heroSlots.map((val, idx) => (
            <HeroSlotPicker
              key={idx}
              value={val}
              heroes={heroes}
              onChange={v => setSlot(idx, v)}
              usedNames={usedNames}
              slotIdx={idx}
            />
          ))}
        </div>
      </div>
      <div className="comp-form__actions">
        <button type="submit" className="btn btn--gold">Ulozit kompu</button>
        <button type="button" className="btn btn--outline" onClick={onCancel}>Zrusit</button>
      </div>
    </form>
  )
}

function CompCard({ comp, selectedMap, heroes, onEdit, onDelete, onUse }) {
  const compat = mapCompatibility(comp, selectedMap)
  return (
    <div className="comp-card">
      <div className="comp-card__header">
        <div className="comp-card__name">{comp.name}</div>
        {compat && (
          <span className={`compat-badge ${compat.cls}`} title={compat.label}>
            {compat.label}
          </span>
        )}
      </div>

      <div className="comp-card__portraits">
        {comp.heroes.map(name => {
          const hero = heroes.find(h => h.name === name)
          const isStrong = selectedMap?.strongHeroes?.includes(name)
          return (
            <div
              key={name}
              className={`comp-portrait${isStrong ? ' comp-portrait--strong' : ''}`}
              title={name}
            >
              {hero ? (
                <img
                  src={hero.portrait}
                  alt={name}
                  onError={e => { e.target.style.display = 'none' }}
                />
              ) : (
                <div className="comp-portrait__fallback">{name.charAt(0)}</div>
              )}
              <div className="comp-portrait__name">{name}</div>
            </div>
          )
        })}
        {comp.heroes.length === 0 && (
          <div className="comp-card__empty">Zadni hrdinove</div>
        )}
      </div>

      {comp.notes && (
        <div className="comp-card__notes">{comp.notes}</div>
      )}

      <div className="comp-card__actions">
        <button className="btn btn--teal btn--small" onClick={() => onUse(comp)}>
          Pouzit v draftu
        </button>
        <button className="btn btn--outline btn--small" onClick={() => onEdit(comp)}>
          Upravit
        </button>
        <button className="btn btn--danger btn--small" onClick={() => onDelete(comp.id)}>
          Smazat
        </button>
      </div>
    </div>
  )
}

export default function TabKompy({ heroes, compositions, setCompositions, selectedMap, loadCompToDraft }) {
  const [showForm, setShowForm] = useState(false)
  const [editingComp, setEditingComp] = useState(null)

  function handleSave(comp) {
    if (editingComp) {
      setCompositions(prev => prev.map(c => c.id === comp.id ? comp : c))
    } else {
      setCompositions(prev => [...prev, comp])
    }
    setShowForm(false)
    setEditingComp(null)
  }

  function handleEdit(comp) {
    setEditingComp(comp)
    setShowForm(true)
  }

  function handleDelete(id) {
    if (confirm('Smazat tuto kompu?')) {
      setCompositions(prev => prev.filter(c => c.id !== id))
    }
  }

  function handleCancel() {
    setShowForm(false)
    setEditingComp(null)
  }

  return (
    <div className="tab-kompy">
      <div className="kompy-header">
        <div className="kompy-title">
          Moje Komposice
          {selectedMap && (
            <span className="kompy-map-badge">Mapa: {selectedMap.name}</span>
          )}
        </div>
        {!showForm && (
          <button className="btn btn--gold" onClick={() => setShowForm(true)}>
            + Nova kompa
          </button>
        )}
      </div>

      {showForm && (
        <div className="comp-form-wrapper">
          <div className="comp-form-title">{editingComp ? 'Upravit kompu' : 'Nova kompa'}</div>
          <CompForm
            heroes={heroes}
            onSave={handleSave}
            onCancel={handleCancel}
            initial={editingComp}
          />
        </div>
      )}

      {compositions.length === 0 && !showForm && (
        <div className="empty-state empty-state--large">
          <div className="empty-state__icon">?</div>
          <div>Zadne ulozene komposice.</div>
          <div>Klikni "+ Nova kompa" pro vytvoreni.</div>
        </div>
      )}

      <div className="comps-list">
        {compositions.map(comp => (
          <CompCard
            key={comp.id}
            comp={comp}
            selectedMap={selectedMap}
            heroes={heroes}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onUse={loadCompToDraft}
          />
        ))}
      </div>
    </div>
  )
}
