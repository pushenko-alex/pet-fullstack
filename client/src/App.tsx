import { NavLink, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { ProductPage } from './pages/ProductPage'
import { CartPage } from './pages/CartPage'
import { useCart } from './store/cartStore'

function App() {
  const { totalItems } = useCart()

  return (
    <div className="app-shell">
      <header className="header">
        <div className="container row-between">
          <NavLink to="/" className="brand">
            <span className="brand-title">Mini Shop</span>
            <span className="brand-subtitle">tech store</span>
          </NavLink>

          <nav className="nav">
            <NavLink to="/cart" className="nav-link cart-link" aria-label="Cart">
              <svg
                className="cart-icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 4H5L7 15H18L21 7H8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="9" cy="19" r="1.4" fill="currentColor" />
                <circle cx="18" cy="19" r="1.4" fill="currentColor" />
              </svg>
              <span className="cart-count">{totalItems}</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
