import React, { useMemo } from 'react'
import useSearch from '../hooks/useSearch'

export default function FilterPanel() {
  const { filters, setFilters, facets, setPage, runSearch } = useSearch()

  const toggle = (key, value) => {
    const arr = new Set(filters[key])
    if (arr.has(value)) arr.delete(value)
    else arr.add(value)
    const next = { ...filters, [key]: Array.from(arr) }
    setFilters(next)
    setPage(1)
    runSearch({ page: 1 })
  }

  const presetRanges = useMemo(() => ([
    { label: '< $500', min: '', max: 500 },
    { label: '$500 - $1000', min: 500, max: 1000 },
    { label: '$1000 - $2000', min: 1000, max: 2000 },
    { label: '> $2000', min: 2000, max: '' }
  ]), [])

  const onPriceChange = (key, value) => {
    const next = { ...filters, [key]: value }
    setFilters(next)
  }

  const applyPrice = () => { setPage(1); runSearch({ page: 1 }) }

  const clearAll = () => {
    setFilters({ categories: [], brands: [], minPrice: '', maxPrice: '', minRating: '' })
    setPage(1)
    runSearch({ page: 1 })
  }

  return (
    <aside className="filters">
      <div className="filters-header">
        <h3>Filters</h3>
        <button className="link" onClick={clearAll}>Clear All</button>
      </div>

      <section>
        <h4>Price</h4>
        <div className="price-inputs">
          <input type="number" placeholder="Min" value={filters.minPrice} onChange={(e) => onPriceChange('minPrice', e.target.value)} />
          <input type="number" placeholder="Max" value={filters.maxPrice} onChange={(e) => onPriceChange('maxPrice', e.target.value)} />
          <button className="btn" onClick={applyPrice}>Apply</button>
        </div>
        <div className="chips">
          {presetRanges.map((r) => (
            <button key={r.label} className="chip" onClick={() => { setFilters({ ...filters, minPrice: r.min, maxPrice: r.max }); setPage(1); runSearch({ page: 1 }) }}>{r.label}</button>
          ))}
        </div>
      </section>

      <section>
        <h4>Category</h4>
        <ul className="facet-list">
          {facets.categories.map((c) => (
            <li key={c.key}>
              <label>
                <input type="checkbox" checked={filters.categories.includes(c.key)} onChange={() => toggle('categories', c.key)} />
                {c.key} <span className="count">({c.doc_count})</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h4>Brand</h4>
        <ul className="facet-list">
          {facets.brands.map((b) => (
            <li key={b.key}>
              <label>
                <input type="checkbox" checked={filters.brands.includes(b.key)} onChange={() => toggle('brands', b.key)} />
                {b.key} <span className="count">({b.doc_count})</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h4>Rating</h4>
        <div className="ratings">
          {[5,4,3,2].map((r) => (
            <button key={r} className={`chip ${String(filters.minRating) === String(r) ? 'active' : ''}`} onClick={() => { setFilters({ ...filters, minRating: r }); setPage(1); runSearch({ page: 1 }) }}>{r}+ stars</button>
          ))}
        </div>
      </section>
    </aside>
  )
}



