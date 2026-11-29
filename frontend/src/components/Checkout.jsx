import { useState } from 'react'

const getCartonPrice = (product) => product.cartonPrice ?? product.pricePerPair * product.minOrderQuantity

function Checkout({ cart, onClose }) {
  const [customer, setCustomer] = useState({ shopName: '', phone: '', address: '', city: '', state: '', pincode: '' })
  const totalCartons = cart.reduce((sum, item) => sum + item.cartons, 0)
  const productTotal = cart.reduce((sum, item) => sum + getCartonPrice(item.product) * item.cartons, 0)
  const courierTotal = totalCartons * 200
  const grandTotal = productTotal + courierTotal

  function handleChange(event) {
    const { name, value } = event.target
    setCustomer((current) => ({ ...current, [name]: value }))
  }

  function handlePlaceOrder(event) {
    event.preventDefault()
    const orderLines = cart.map(({ product, cartons }) => {
      const pairs = cartons * product.minOrderQuantity
      const amount = cartons * getCartonPrice(product)
      return `${product.sku} - ${product.name} | ${cartons} carton(s) | ${pairs} pairs | ₹${amount.toLocaleString('en-IN')}`
    }).join('\n')
    const message = `*TRUEWALK WHOLESALE ORDER*\n\nShop: ${customer.shopName}\nContact: ${customer.phone}\nAddress: ${customer.address}, ${customer.city}, ${customer.state} - ${customer.pincode}\n\n*ORDER DETAILS*\n${orderLines}\n\nProduct total: ₹${productTotal.toLocaleString('en-IN')}\nCourier estimate: ₹${courierTotal.toLocaleString('en-IN')}\n*Estimated grand total: ₹${grandTotal.toLocaleString('en-IN')}*\n\nPlease confirm availability and final transport charges.`
    window.open(`https://wa.me/917527987704?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="checkout-overlay"><section className="checkout-modal" role="dialog" aria-modal="true" aria-label="Wholesale checkout"><button type="button" className="checkout-close" onClick={onClose} aria-label="Close checkout">×</button><p className="eyebrow">ONE LAST STEP</p><h2>Wholesale checkout</h2><p className="checkout-intro">Share your delivery details. Your order summary will be sent to TRUEWALK on WhatsApp for confirmation.</p>
      <form onSubmit={handlePlaceOrder}><label>Shop / business name<input name="shopName" value={customer.shopName} onChange={handleChange} required placeholder="Your shop name" /></label><label>Contact number<input name="phone" value={customer.phone} onChange={handleChange} required type="tel" inputMode="tel" pattern="[0-9+() -]{8,18}" placeholder="Your mobile number" /></label><label>Delivery address<textarea name="address" value={customer.address} onChange={handleChange} required placeholder="House number, street and area" rows="3" /></label><div className="checkout-row"><label>City<input name="city" value={customer.city} onChange={handleChange} required /></label><label>State<input name="state" value={customer.state} onChange={handleChange} required /></label></div><label>PIN code<input name="pincode" value={customer.pincode} onChange={handleChange} required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="6-digit PIN code" /></label>
      <div className="checkout-summary"><h3>Order summary</h3><p><span>Total cartons</span><strong>{totalCartons}</strong></p><p><span>Product amount</span><strong>₹{productTotal.toLocaleString('en-IN')}</strong></p><p><span>Courier estimate</span><strong>₹{courierTotal.toLocaleString('en-IN')}</strong></p><div><span>Estimated total</span><strong>₹{grandTotal.toLocaleString('en-IN')}</strong></div></div><button className="checkout-submit" type="submit">Send order on WhatsApp ↗</button></form>
    </section></div>
  )
}

export default Checkout
