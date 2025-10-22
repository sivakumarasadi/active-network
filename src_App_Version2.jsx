import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'
import ProductPage from './pages/ProductPage'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        © {new Date().getFullYear()} Active Network — All rights reserved.
      </footer>
    </div>
  )
}