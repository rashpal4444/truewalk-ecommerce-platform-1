import { useState } from 'react'
import Checkout from './Checkout'

const COURIER_PER_CARTON = 200
const getCartonPrice = (product) => product.cartonPrice ?? product.pricePerPair * product.minOrderQuantity

function Cart({ cart, onUpdateCart, onRemoveItem, onClose }) {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const totalCartons = cart.reduce((sum, item) => sum + item.cartons, 0)
  const totalPairs = cart.reduce((sum, item) => sum + item.cartons * item.product.minOrderQuantity, 0)
  const productTotal = cart.reduce((sum, item) => sum + item.cartons * getCartonPrice(item.product), 0)
  const courierTotal = totalCartons * COURIER_PER_CARTON
  const grandTotal = productTotal + courierTotal

  if (isCheckoutOpen) return <Checkout cart={cart} onClose={() => setIsCheckoutOpen(false)} />

  return (
    <div className="cart-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <aside className="cart-panel" role="dialog" aria-modal="true" aria-label="Wholesale shopping cart">
        <div className="cart-header"><div><p className="eyebrow">YOUR WHOLESALE ORDER</p><h2>Shopping cart <span>({totalCartons})</span></h2></div><button type="button" className="cart-close" onClick={onClose} aria-label="Close cart">×</button></div>
        {cart.length === 0 ? <div className="empty-cart"><div className="empty-cart-mark">TW</div><h3>Your cart is waiting.</h3><p>Add a product carton to begin your wholesale order.</p><button type="button" onClick={onClose}>Continue shopping</button></div> : <>
          <div className="cart-items">{cart.map(({ product, cartons }) => {
            const amount = cartons * getCartonPrice(product)
            return <article className="cart-item" key={product.id}><div className="cart-item-info"><span className="cart-item-sku">{product.sku}</span><h3>{product.name}</h3><p>{product.minOrderQuantity} pairs per carton</p><div className="cart-quantity-control"><button type="button" onClick={() => onUpdateCart(product.id, Math.max(1, cartons - 1))}>−</button><span>{cartons} carton(s)</span><button type="button" onClick={() => onUpdateCart(product.id, cartons + 1)}>+</button></div><button type="button" className="remove-cart-item" onClick={() => onRemoveItem(product.id)}>Remove article</button></div><div className="cart-item-prices"><span>Product amount</span><strong>₹{amount.toLocaleString('en-IN')}</strong></div></article>
          })}</div>
          <div className="cart-total-section"><div className="cart-total-row"><span>Total cartons</span><strong>{totalCartons}</strong></div><div className="cart-total-row"><span>Total pairs</span><strong>{totalPairs.toLocaleString('en-IN')}</strong></div><div className="cart-total-row"><span>Product amount</span><strong>₹{productTotal.toLocaleString('en-IN')}</strong></div><div className="cart-total-row"><span>Courier estimate (₹200/carton)</span><strong>₹{courierTotal.toLocaleString('en-IN')}</strong></div><div className="cart-grand-total"><span>Estimated grand total</span><strong>₹{grandTotal.toLocaleString('en-IN')}</strong></div><p className="cart-note">Courier amount is an estimate and may be confirmed with the transporter.</p><button type="button" className="checkout-button" onClick={() => setIsCheckoutOpen(true)}>Continue to checkout <span>↗</span></button><button type="button" className="continue-shopping-button" onClick={onClose}>Continue shopping</button></div>
        </>}
      </aside>
    </div>
  )
}

export default Cart
