import React from 'react'
import { Link } from 'react-router-dom'

function formatPrice(price, currency='USD'){
  return new Intl.NumberFormat('en-US', { style:'currency', currency }).format(price)
}

export default function ProductCard({ product }) {
  return (
    <article className="card product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="card-body">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-short">{product.short}</p>
        <div className="product-meta">
          <strong className="price">{formatPrice(product.price, product.currency)}</strong>
          <Link to={`/product/${product.id}`} className="details-link">Details →</Link>
        </div>
      </div>
    </article>
  )
}