import React, { createContext, useContext, useMemo, useState } from 'react'

const SearchContext = createContext(null)

export function SearchProvider({ children }) {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ categories: [], brands: [], minPrice: '', maxPrice: '', minRating: '' })
  const [results, setResults] = useState([])
  const [facets, setFacets] = useState({ categories: [], brands: [], ratings: [], price_ranges: [] })
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(12)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const value = useMemo(() => ({
    query, setQuery,
    filters, setFilters,
    results, setResults,
    facets, setFacets,
    total, setTotal,
    page, setPage,
    limit, setLimit,
    loading, setLoading,
    error, setError
  }), [query, filters, results, facets, total, page, limit, loading, error])

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
}

export function useSearchContext() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearchContext must be used within SearchProvider')
  return ctx
}



