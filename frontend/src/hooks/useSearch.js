import { useCallback } from 'react'
import { useSearchContext } from '../context/SearchContext.jsx'
import { searchProducts, getSuggestions } from '../services/api'

export default function useSearch() {
  const {
    query, setQuery,
    filters, setFilters,
    results, setResults,
    facets, setFacets,
    total, setTotal,
    page, setPage,
    limit,
    loading, setLoading,
    error, setError
  } = useSearchContext()

  const runSearch = useCallback(async (override = {}) => {
    try {
      setLoading(true)
      setError('')
      const payload = {
        q: override.query ?? query,
        page: override.page ?? page,
        limit,
        minPrice: filters.minPrice || undefined,
        maxPrice: filters.maxPrice || undefined,
        category: filters.categories,
        brand: filters.brands,
        minRating: filters.minRating || undefined
      }
      const data = await searchProducts(payload)
      setResults(data.results)
      const aggs = data.aggs || {}
      setFacets({
        categories: aggs.categories?.buckets || [],
        brands: aggs.brands?.buckets || [],
        ratings: aggs.ratings?.buckets || [],
        price_ranges: aggs.price_ranges?.buckets || []
      })
      setTotal(data.total || 0)
    } catch (e) {
      setError(e?.message || 'Search failed')
    } finally {
      setLoading(false)
    }
  }, [query, page, limit, filters, setLoading, setError, setResults, setFacets, setTotal])

  const fetchSuggestions = useCallback(async (text) => {
    try {
      return await getSuggestions(text)
    } catch {
      return []
    }
  }, [])

  return {
    query, setQuery,
    filters, setFilters,
    results, facets, total,
    page, setPage,
    limit,
    loading, error,
    runSearch,
    fetchSuggestions
  }
}


