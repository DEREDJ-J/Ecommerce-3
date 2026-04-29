import React from 'react'
import { Button } from '../../components/Button/Button'
import { formatPrice } from '../../utils/format'
import css from './Cart.module.scss'

const Cart = ({ cart, setCart, setPageType }) => {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const tax = subtotal * 0.08
  const shipping = cart.length > 0 ? 15 : 0 // Фиксированная доставка $15, если в корзине что-то есть
  const total = subtotal + tax + shipping

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta
            return newQty > 0 ? { ...item, quantity: newQty } : null
          }
          return item
        })
        .filter(Boolean)
    )
  }

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className={css.cartPage}>
      <div className={css.container}>
        <div className={css.cartList}>
          <h2>Shopping Cart</h2>
          {cart.length === 0 ? (
            <div className={css.emptyCart}>
              <p>Your cart is empty</p>
              <Button onClick={() => setPageType('listing')}>Back to Shopping</Button>
            </div>
          ) : (
            <ul>
              {cart.map((item) => (
                <li key={item.id} className={css.cartItem}>
                  <img src={item.images[0]} alt={item.model} />
                  <div className={css.itemInfo}>
                    <h4>{item.brand}</h4>
                    <p>{item.model}</p>
                  </div>
                  <div className={css.quantityControls}>
                    <Button onClick={() => updateQuantity(item.id, -1)} appearance={2}>
                      –
                    </Button>
                    <span>{item.quantity}</span>
                    <Button onClick={() => updateQuantity(item.id, 1)} appearance={1}>
                      +
                    </Button>
                  </div>
                  <div className={css.itemPrice}>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                    <button className={css.removeBtn} onClick={() => removeItem(item.id)}>
                      ✕
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className={css.summary}>
            <h3>Order Summary</h3>
            <div className={css.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className={css.summaryRow}>
              <span>Tax (8%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className={css.summaryRow}>
              <span>Shipping</span>
              <span>{formatPrice(shipping)}</span>
            </div>
            <div className={css.totalRow}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Button appearance={1}>Proceed to Checkout</Button>
            <button className={css.backBtn} onClick={() => setPageType('listing')}>
              ← Back to Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
