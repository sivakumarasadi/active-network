import React from 'react'
import { useParams, Link } from 'react-router-dom'
import products from '../data/products'

function formatPrice(price, currency='USD'){
  return new Intl.NumberFormat('en-US', { style:'currency', currency }).format(price)
}

export default function ProductPage(){
  const { id } = useParams()
  const product = products.find(p => p.id === id)

  if (!product) {
    return (
      <div>
        <h2>Product not found</h2>
        <p><Link to="/">Back to products</Link></p>
      </div>
    )
  }

  return (
    <article className="product-page">
      <Link to="/" className="back-link">← Back to products</Link>
      <div className="product-hero">
        <img src={product.image} alt={product.name} />
        <div className="product-hero-body">
          <h1>{product.name}</h1>
          <p className="product-short">{product.short}</p>
          <p className="product-price">{formatPrice(product.price, product.currency)}</p>
        </div>
      </div>

      <section className="specs">
        <h2>Specifications</h2>
        <dl>
          {Object.entries(product.specs).map(([k,v]) => (
            <div className="spec-row" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="contact-card">
        <h2>Request a quote</h2>
        <p>Contact us at <a href="mailto:info@activenetwork.example">info@activenetwork.example</a> with the product name and quantity.</p>
      </section>
    </article>
  )
}