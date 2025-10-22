import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          <span className="brand-name">Active Network</span>
        </Link>
        <nav className="nav-links">
          <Link to="/">Products</Link>
          <a href="#contact" onClick={(e)=>{e.preventDefault(); window.scrollTo({top:document.body.scrollHeight, behavior:'smooth'})}}>Contact</a>
        </nav>
      </div>
    </header>
  )
}