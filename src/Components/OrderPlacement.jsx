import React, { useState, useContext } from 'react'
import { Context } from '../Components/ContextAPI' // adjust path if needed

export default function OrderPlacement() {
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [orderPlaced, setOrderPlaced] = useState(false)

  // Get cart items from context
  const { cartItem, handleQuantityChange } = useContext(Context)

  const handlePaymentChange = (e) => {
    setPaymentMethod(e.target.value)
  }

  const handleOrder = (e) => {
    e.preventDefault()
    setOrderPlaced(true)
  }

  // Calculate total
  const totalAmount = cartItem.reduce(
    (sum, v) => sum + (Number(v.price) || 0) * (Number(v.quantity) || 1),
    0
  )

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold text-primary text-center">Order Payment</h2>

      {/* Cart Items Section */}
      <div className="bg-white rounded shadow p-4 mb-4">
        <h4 className="fw-bold mb-3 text-secondary">Your Cart</h4>
        {cartItem.length > 0 ? (
          cartItem.map((v, i) => (
            <div className="d-flex align-items-center border-bottom py-3" key={i}>
              <img src={v.image} alt={v.name} style={{ width: 60, height: 60, borderRadius: 8, objectFit: "cover" }} />
              <div className="ms-3 flex-grow-1">
                <p className="mb-1 fw-semibold">{v.name}</p>
                <p className="mb-0 text-muted">₹{v.price} x {v.quantity} = <span className="fw-bold text-success">₹{v.price * v.quantity}</span></p>
              </div>
              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => handleQuantityChange(v.id, "minus")}
                  disabled={v.quantity <= 1}
                  title="Decrease quantity"
                >-</button>
                <span className="fw-bold">{v.quantity}</span>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => handleQuantityChange(v.id, "add")}
                  title="Increase quantity"
                >+</button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-muted py-4">Your cart is empty.</div>
        )}
        <div className="d-flex justify-content-end mt-3">
          <span className="fw-bold fs-5 text-success">Total: ₹{totalAmount}</span>
        </div>
      </div>

      {/* Payment Form / Success Message */}
      {!orderPlaced ? (
        <form className="bg-white p-4 rounded shadow" onSubmit={handleOrder}>
          <h4 className="fw-bold mb-3 text-secondary">Choose Payment Method</h4>
          <div className="mb-3">
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={handlePaymentChange}
                id="cod"
              />
              <label className="form-check-label" htmlFor="cod">
                <span role="img" aria-label="cash">💵</span> Cash on Delivery
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={handlePaymentChange}
                id="card"
              />
              <label className="form-check-label" htmlFor="card">
                <span role="img" aria-label="card">💳</span> Credit/Debit Card
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === 'upi'}
                onChange={handlePaymentChange}
                id="upi"
              />
              <label className="form-check-label" htmlFor="upi">
                <span role="img" aria-label="upi">📱</span> UPI
              </label>
            </div>
          </div>
          {paymentMethod === 'card' && (
            <div className="mb-3">
              <label className="form-label">Card Number</label>
              <input type="text" className="form-control mb-2" placeholder="Enter card number" required />
              <label className="form-label">Expiry Date</label>
              <input type="text" className="form-control mb-2" placeholder="MM/YY" required />
              <label className="form-label">CVV</label>
              <input type="password" className="form-control" placeholder="CVV" required />
            </div>
          )}
          {paymentMethod === 'upi' && (
            <div className="mb-3">
              <label className="form-label">UPI ID</label>
              <input type="text" className="form-control" placeholder="yourupi@bank" required />
            </div>
          )}
          <button type="submit" className="btn btn-success px-4 py-2 fw-bold w-100 mt-3">
            <span role="img" aria-label="order">🛒</span> Place Order
          </button>
        </form>
      ) : (
        <div className="alert alert-success mt-4 text-center">
          <h4 className="fw-bold mb-3">Order Placed Successfully!</h4>
          <p>
            <span className="fw-semibold text-primary">
              {paymentMethod.toUpperCase()}
            </span> payment selected.
          </p>
          <h5 className="mt-3 mb-2">Ordered Items:</h5>
          <ul className="list-group mb-3">
            {cartItem.length > 0 ? (
              cartItem.map((item, idx) => (
                <li
                  className="list-group-item d-flex justify-content-between align-items-center"
                  key={idx}
                >
                  <span>
                    <strong>{item.name}</strong> &times; {item.quantity}
                  </span>
                  <span className="fw-bold text-success">
                    ₹{item.price * item.quantity}
                  </span>
                </li>
              ))
            ) : (
              <li className="list-group-item">No items in cart.</li>
            )}
          </ul>
          <p className="mb-0">Thank you for shopping with us.</p>
        </div>
      )}
    </div>
  )
}
