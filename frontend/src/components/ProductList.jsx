import React from 'react'
import ProductCard from './ProductCard.jsx'

export default function ProductList({ items }) {
  if (!items.length) return <div className="empty">No products found.</div>
  return (
    <div className="grid">
      {items.map((p) => (
        <ProductCard key={p.id || p._id} product={p} />
      ))}
    </div>
  )
}



