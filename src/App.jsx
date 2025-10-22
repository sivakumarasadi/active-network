import React, { Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import './index.css'

// Lazy-load pages for slightly faster initial load
const ProductList = lazy(() => import('./components/ProductList'))
const ProductPage = lazy(() => import('./pages/ProductPage'))

// Small fallback while lazy components load
function Loading() {
  return (
    <div className="container" style={{ paddingTop: 28 }}>
      <p>Loading…</p>
    </div>
  )
}

// Scroll to top on route change (small UX nicety)
function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation()
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <ScrollToTopOnRouteChange />

      <main className="container" style={{ paddingBottom: 24 }}>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route
              path="*"
              element={
                <div style={{ padding: 18 }}>
                  <h2>Page not found</h2>
                  <p>
                    The page you are looking for does not exist. Go back to{' '}
                    <a href="/" onClick={(e) => { e.preventDefault(); window.history.pushState({}, '', '/'); window.location.reload() }}>
                      products
                    </a>.
                  </p>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>

      <footer className="site-footer">
        © {new Date().getFullYear()} Active Network — All rights reserved.
      </footer>
    </div>
  )
}