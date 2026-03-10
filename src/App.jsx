import { useState, useRef, useEffect } from 'react'
import './App.css'
import laptopImg from './assets/laptop.jpeg'
import headphonesImg from './assets/headphone.jpeg'
import tshirtImg from './assets/t-shirt.avif'
import shoesImg from './assets/shoes.avif'
import coffeeMugImg from './assets/coffee-mug.jpeg'

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000, image: laptopImg },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000, image: headphonesImg },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800, image: tshirtImg },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500, image: shoesImg },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300, image: coffeeMugImg }
]

const categories = ["All", "Electronics", "Clothing", "Home"]

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <strong>₹{product.price.toLocaleString('en-IN')}</strong>
    </article>
  )
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterOpen, setFilterOpen] = useState(false)
  const filterRef = useRef(null)

  useEffect(() => {
    function handleOutsideClick(e) {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="brand">
          <svg width="18" height="18" viewBox="0 0 76 65" fill="currentColor" aria-hidden="true">
            <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
          </svg>
          <span>Store</span>
        </div>
        <h1>Product Explorer</h1>
        <p className="hero-copy">Search and filter products instantly.</p>
      </section>

      <section className="controls-panel">
        <div className="search-row">
          <label className="search-field" htmlFor="product-search">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
              aria-hidden="true">
              <circle cx="6.5" cy="6.5" r="4" />
              <line x1="10.5" y1="10.5" x2="14" y2="14" />
            </svg>
            <input
              id="product-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              autoComplete="off"
            />
          </label>

          <div className="filter-dropdown" ref={filterRef}>
            <button
              type="button"
              aria-label="Filter by category"
              className={`filter-trigger${filterOpen ? ' open' : ''}`}
              onClick={() => setFilterOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={filterOpen}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                aria-hidden="true">
                <path d="M2 4h12M5 8h6M7 12h2" />
              </svg>
              {selectedCategory === "All" ? "Category" : selectedCategory}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true"
                style={{ marginLeft: 2, transition: 'transform 0.15s', transform: filterOpen ? 'rotate(180deg)' : 'none' }}>
                <path d="M2 4l4 4 4-4" />
              </svg>
            </button>

            {filterOpen && (
              <div className="filter-menu" role="listbox" aria-label="Select category">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="option"
                    aria-selected={selectedCategory === category}
                    className={`filter-option${selectedCategory === category ? ' active' : ''}`}
                    onClick={() => {
                      setSelectedCategory(category)
                      setFilterOpen(false)
                    }}
                  >
                    {category}
                    {selectedCategory === category && (
                      <svg className="check-icon" width="12" height="12" viewBox="0 0 12 12"
                        fill="none" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M1.5 6l3.5 3.5 5.5-5.5" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="results-panel" aria-live="polite">
        <div className="results-header">
          <h2>Products</h2>
          <p>{filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''}</p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No products found</p>
        )}
      </section>
    </main>
  )
}

export default App
