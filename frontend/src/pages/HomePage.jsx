import React, { useEffect } from 'react'
import Header from '../components/Header.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import ProductList from '../components/ProductList.jsx'
import Pagination from '../components/Pagination.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import useSearch from '../hooks/useSearch'

export default function HomePage() {
  const { results, total, page, setPage, limit, loading, error, runSearch } = useSearch()

  useEffect(() => { runSearch({ page: 1 }) }, [runSearch])

  return (
    <div>
      <Header />
      <main className="container">
        <SearchBar />
        <div className="content">
          <FilterPanel />
          <section className="results">
            <div className="results-header">
              <div className="count">{total} products</div>
            </div>
            {loading ? <LoadingSpinner /> : (
              <>
                <ProductList items={results} />
                <Pagination page={page} limit={limit} total={total} onChange={(p) => { setPage(p); runSearch({ page: p }) }} />
              </>
            )}
            {error && <div className="error" role="alert">{error}</div>}
          </section>
        </div>
      </main>
    </div>
  )
}



