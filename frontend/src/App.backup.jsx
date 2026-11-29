import BusinessTrust from './components/BusinessTrust'
import Policies from './components/Policies'
import { useState } from 'react'
import products from './data/products'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  function handleAddToCart(product, cartonsToAdd) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.product.id === product.id
      )

      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                cartons: item.cartons + cartonsToAdd,
              }
            : item
        )
      }

      return [
        ...currentCart,
        {
          product,
          cartons: cartonsToAdd,
        },
      ]
    })

    setIsCartOpen(true)
  }

  function handleUpdateCart(productId, newCartons) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId
          ? { ...item, cartons: newCartons }
          : item
      )
    )
  }

  function handleRemoveItem(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId)
    )
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.cartons,
    0
  )

  return (
    <>
      <AnnouncementBar />

      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="hero-eyebrow">THE NEW EVERYDAY</p>

            <h1>
              Walk your way.
              <br />
              Wear your story.
            </h1>

            <p className="hero-description">
              Everyday comfort. Timeless style.
              Made for wherever life takes you.
            </p>

            <a href="#collection" className="shop-button">
              Explore Collection
            </a>
          </div>

          <div className="hero-visual">
            <div className="hero-circle">
              <span>
                TRUE
                <br />
                WALK
              </span>
            </div>

            <div className="hero-product-label">
              <span>01 / DAILY ESSENTIALS</span>
              <span>COMFORT IN EVERY STEP</span>
            </div>
          </div>
        </section>
         <BusinessTrust />
        <section id="collection" className="collection">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">CURATED FOR YOU</p>
              <h2>Discover TRUEWALK</h2>
            </div>

            <p>
              Built for everyday movement.
              Designed for everyday life.
            </p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {isCartOpen && (
        <Cart
          cart={cart}
          onUpdateCart={handleUpdateCart}
          onRemoveItem={handleRemoveItem}
          onClose={() => setIsCartOpen(false)}
        />
      )}
    </>
  )
}

export default App
