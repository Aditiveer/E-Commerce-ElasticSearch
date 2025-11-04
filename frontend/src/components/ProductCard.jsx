import React from 'react'

function Stars({ rating }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  return (
    <div className="stars" aria-label={`Rating ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < full ? 'star full' : half && i === full ? 'star half' : 'star'}>★</span>
      ))}
    </div>
  )
}

export default function ProductCard({ product }) {
  const inStock = product.stock > 0
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <div className="card-body">
        <div className="badge-row">
          <span className={`badge ${inStock ? 'success' : 'danger'}`}>{inStock ? 'In Stock' : 'Out of Stock'}</span>
          {product.score != null && <span className="badge">Score: {product.score.toFixed(2)}</span>}
        </div>
        <h3 className="name">{product.name}</h3>
        <div className="brand">{product.brand} • {product.category}</div>
        <p className="desc">{product.description}</p>
        <div className="price">${product.price}</div>
        <Stars rating={product.rating} />
        <div className="actions">
          <button className="btn primary">Add to Cart</button>
          <button className="btn">Wishlist</button>
        </div>
      </div>
    </div>
  )
}



