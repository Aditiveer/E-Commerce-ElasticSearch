import React, { useEffect, useMemo, useState } from 'react'
import useDebounce from '../hooks/useDebounce'
import useSearch from '../hooks/useSearch'

export default function SearchBar() {
  const { query, setQuery, runSearch, fetchSuggestions, setPage } = useSearch()
  const [local, setLocal] = useState(query)
  const [suggestions, setSuggestions] = useState([])
  const debounced = useDebounce(local, 500)

  useEffect(() => { setLocal(query) }, [query])

  useEffect(() => {
    let active = true
    ;(async () => {
      if (!debounced) { setSuggestions([]); return }
      const s = await fetchSuggestions(debounced)
      if (active) setSuggestions(s)
    })()
    return () => { active = false }
  }, [debounced, fetchSuggestions])

  const onSubmit = (e) => {
    e.preventDefault()
    setQuery(local)
    setPage(1)
    runSearch({ query: local, page: 1 })
  }

  const showClear = useMemo(() => local.length > 0, [local])

  return (
    <div className="search-bar">
      <form onSubmit={onSubmit} role="search" aria-label="Product search">
        <input
          type="text"
          value={local}
          onChange={(e) => setLocal(e.target.value)}
          placeholder="Search products..."
          aria-autocomplete="list"
          aria-controls="suggestions"
        />
        {showClear && (
          <button type="button" className="btn" onClick={() => { setLocal(''); setQuery(''); setPage(1); runSearch({ query: '', page: 1 }) }}>Clear</button>
        )}
        <button type="submit" className="btn primary">Search</button>
      </form>
      {suggestions.length > 0 && (
        <ul id="suggestions" className="suggestions" role="listbox">
          {suggestions.map((s) => (
            <li key={s} role="option" onClick={() => { setLocal(s); setQuery(s); setPage(1); runSearch({ query: s, page: 1 }); setSuggestions([]) }}>{s}</li>
          ))}
        </ul>
      )}
    </div>
  )
}



