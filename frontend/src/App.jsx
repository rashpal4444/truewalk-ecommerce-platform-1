import { useState } from 'react'
import products from './data/products'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import BusinessTrust from './components/BusinessTrust'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'
import Footer from './components/Footer'
import Policies from './components/Policies'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  function handleAddToCart(product, cartonsToAdd) {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id)
      if (existing) {
        return current.map((item) => item.product.id === product.id
          ? { ...item, cartons: item.cartons + cartonsToAdd }
          : item)
      }
      return [...current, { product, cartons: cartonsToAdd }]
    })
    setIsCartOpen(true)
  }

  function handleUpdateCart(productId, newCartons) {
    setCart((current) => current.map((item) => item.product.id === productId
      ? { ...item, cartons: Math.max(1, newCartons) }
      : item))
  }

  function handleRemoveItem(productId) {
    setCart((current) => current.filter((item) => item.product.id !== productId))
  }

  const cartCount = cart.reduce((sum, item) => sum + item.cartons, 0)

  return (
    <>
      <AnnouncementBar />
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">ARJUN INTERNATIONAL PRESENTS</p>
            <h1>Every step.<br /><em>Made to move.</em></h1>
            <p className="hero-description">Everyday footwear for every journey. Explore the TRUEWALK wholesale collection, made for comfort, value and dependable business.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#collection">Explore collection <span>↗</span></a>
              <a className="text-link" href="#about">Our story</a>
            </div>
            <div className="hero-proof"><span>30+ YEARS</span><span>FOOTWEAR EXPERIENCE</span><span>JALANDHAR, INDIA</span></div>
          </div>
          <div className="hero-visual" role="img" aria-label="TRUEWALK footwear collection">
            <div className="hero-image-main"><img src="/images/ladies-pvc-emb-1.jpeg" alt="TRUEWALK footwear collection" /></div>
            <div className="hero-stamp"><span>TRUE</span><strong>WALK</strong><small>COMFORT IN EVERY STEP</small></div>
            <div className="hero-index">COLLECTION 01 <span>—</span> DAILY ESSENTIALS</div>
          </div>
        </section>

        <section className="brand-strip" aria-label="Brand values">
          <span>WHOLESALE FOOTWEAR</span><i>✳</i><span>EVERYDAY COMFORT</span><i>✳</i><span>TRUSTED EXPERIENCE</span><i>✳</i><span>TRUEWALK BY ARJUN INTERNATIONAL</span>
        </section>

        <BusinessTrust />

        <section id="collection" className="collection section-wrap">
          <div className="section-heading">
            <div><p className="eyebrow">THE TRUEWALK LINEUP</p><h2>Find your <em>everyday.</em></h2></div>
            <p>Explore our current wholesale articles. Each product lists its carton packing, size assortment and pricing clearly.</p>
          </div>
          <div className="collection-meta"><span>06 ARTICLES</span><span>WHOLESALE COLLECTION · INDIA</span></div>
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />)}
          </div>
        </section>

        <section className="wholesale-banner">
          <div><p className="eyebrow">MADE FOR RETAILERS</p><h2>Good footwear.<br /><em>Good business.</em></h2></div>
          <div className="wholesale-copy"><p>Stock your shelves with dependable everyday footwear from TRUEWALK. Browse carton details and send your wholesale order directly to our team.</p><a className="button button-light" href="#collection">Shop wholesale articles <span>↗</span></a></div>
        </section>
        <Policies />
      </main>
      <Footer />
      {isCartOpen && <Cart cart={cart} onUpdateCart={handleUpdateCart} onRemoveItem={handleRemoveItem} onClose={() => setIsCartOpen(false)} />}
    </>
  )
}

export default App
