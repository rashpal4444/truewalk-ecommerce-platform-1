import { useState } from 'react'

const COURIER_PER_CARTON = 200

const productImages = {
  'TW-001': ['/images/niwar-spl-new-1.jpeg', '/images/niwar-spl-new-2.jpeg', '/images/niwar-special.jpg', '/images/niwar-special-2.jpg'],
  'TW-002': ['/images/gents-rexine-new.jpeg', '/images/rexine.jpg', '/images/rexine-2.jpg'],
  'TW-003': ['/images/ladies-dc-new-1.jpeg', '/images/ladies-dc-new-2.jpeg', '/images/ladies-dc.jpg', '/images/ladies-dc-2.jpg', '/images/ladies-dc-3.jpg'],
  'TW-004': ['/images/health.jpg', '/images/health-2.jpg'],
  'TW-005': ['/images/kids-ben10.jpeg'],
  'TW-006': ['/images/ladies-pvc-emb-1.jpeg', '/images/ladies-pvc-emb-2.jpeg', '/images/ladies-pvc-emb-3.jpeg'],
}

function ProductCard({ product, onAddToCart }) {
  const [cartons, setCartons] = useState(1)
  const [imageIndex, setImageIndex] = useState(0)
  const images = productImages[product.sku] || (product.image ? [product.image] : [])
  const cartonPrice = product.cartonPrice ?? product.pricePerPair * product.minOrderQuantity
  const pairs = cartons * product.minOrderQuantity
  const productTotal = cartons * cartonPrice
  const courierTotal = cartons * COURIER_PER_CARTON

  function changeImage(direction) {
    setImageIndex((current) => (current + direction + images.length) % images.length)
  }

  return (
    <article className="product-card">
      <div className="product-image-wrap" style={{ height: 340, minHeight: 340, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", background: "#eeece5" }}>
        <div className="product-image-top"><span>{product.sku}</span><span className="stock-dot">IN STOCK</span></div>
        {images.length > 0
          ? <img className="real-product-image" src={images[imageIndex]} alt={`${product.name} footwear`} loading="lazy" style={{ display: "block", width: "100%", height: "100%", maxWidth: "100%", maxHeight: "100%", objectFit: "contain", objectPosition: "center", padding: "16px", margin: "auto", transform: "none" }} />
          : <div className="product-image-placeholder">TRUEWALK</div>}
        <span className="product-category">{product.category}</span>
        {images.length > 1 && <div className="image-gallery-controls"><button type="button" onClick={() => changeImage(-1)} aria-label="Previous product image">‹</button><span>{imageIndex + 1} / {images.length}</span><button type="button" onClick={() => changeImage(1)} aria-label="Next product image">›</button></div>}
      </div>
      <div className="product-info">
        <div className="product-title-row"><div><p className="product-kicker">TRUEWALK ESSENTIALS</p><h3>{product.name}</h3></div><span className="product-color">{product.color}</span></div>
        <div className="product-price-line"><strong>₹{product.pricePerPair.toLocaleString('en-IN')}</strong><span>per pair</span></div>
        <div className="product-specs"><div><span>Carton packing</span><strong>{product.minOrderQuantity} pairs</strong></div><div><span>Price per carton</span><strong>₹{cartonPrice.toLocaleString('en-IN')}</strong></div></div>
        <div className="product-sizes"><span>SIZE ASSORTMENT</span><div className="size-list">{product.sizes.map((size, index) => <span key={`${size}-${index}`} className="size-item">{size}</span>)}</div></div>
        <p className="product-description">{product.description}</p>
        <div className="carton-selector"><span className="selector-label">CARTONS TO ORDER</span><div className="quantity-control"><button type="button" onClick={() => setCartons((n) => Math.max(1, n - 1))} aria-label="Decrease cartons">−</button><span className="carton-quantity">{cartons}</span><button type="button" onClick={() => setCartons((n) => n + 1)} aria-label="Increase cartons">+</button></div></div>
        <div className="order-breakdown"><div className="breakdown-row"><span>Total pairs</span><span>{pairs.toLocaleString('en-IN')}</span></div><div className="breakdown-row"><span>Product amount</span><span>₹{productTotal.toLocaleString('en-IN')}</span></div><div className="breakdown-row"><span>Courier estimate (₹200/carton)</span><span>₹{courierTotal.toLocaleString('en-IN')}</span></div><div className="breakdown-total"><span>Estimated total</span><strong>₹{(productTotal + courierTotal).toLocaleString('en-IN')}</strong></div></div>
        <button className="product-button" type="button" onClick={() => onAddToCart(product, cartons)} disabled={!product.inStock}>Add to wholesale cart <span>↗</span></button>
      </div>
    </article>
  )
}

export default ProductCard
