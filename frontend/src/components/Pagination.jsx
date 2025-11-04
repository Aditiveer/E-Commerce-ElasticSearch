import React, { useMemo } from 'react'

export default function Pagination({ page, limit, total, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const pages = useMemo(() => {
    const arr = []
    for (let i = 1; i <= totalPages; i++) arr.push(i)
    return arr
  }, [totalPages])

  const go = (p) => { if (p >= 1 && p <= totalPages) onChange(p) }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button className="btn" onClick={() => go(1)} disabled={page === 1}>« First</button>
      <button className="btn" onClick={() => go(page - 1)} disabled={page === 1}>‹ Prev</button>
      {pages.map((p) => (
        <button key={p} className={`btn ${p === page ? 'active' : ''}`} onClick={() => go(p)}>{p}</button>
      ))}
      <button className="btn" onClick={() => go(page + 1)} disabled={page === totalPages}>Next ›</button>
      <button className="btn" onClick={() => go(totalPages)} disabled={page === totalPages}>Last »</button>
    </nav>
  )
}



