import React, { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";
import CheckoutModal from "../components/CheckoutModal";

function CartPage({ goOrders }) {
  const { cart, setCart } = useContext(StoreContext);
  const [show, setShow] = useState(false);

  const updateQty = (id, delta) => {
    setCart(
      cart.map((item) =>
        item.id === id 
          ? { ...item, qty: Math.max(1, item.qty + delta) } 
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-container">
      <style>{`
        .cart-container {
          padding: 40px 20px;
          max-width: 1100px;
          margin: 0 auto;
          font-family: 'Inter', -apple-system, sans-serif;
          color: #1a1a1a;
        }

        .cart-title {
          font-size: 2rem;
          margin-bottom: 30px;
          border-bottom: 2px solid #eee;
          padding-bottom: 10px;
        }

        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 40px;
        }

        /* Items List */
        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cart-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        .item-img {
          width: 80px;
          height: 80px;
          object-fit: contain;
          background: #f9f9f9;
          border-radius: 8px;
        }

        .item-details {
          flex: 1;
        }

        .item-details h3 {
          font-size: 1.1rem;
          margin: 0 0 5px 0;
        }

        .item-price {
          color: #666;
          font-weight: 500;
        }

        /* Quantity Controls */
        .qty-controls {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #f1f1f1;
          padding: 5px 10px;
          border-radius: 20px;
        }

        .qty-btn {
          border: none;
          background: none;
          font-size: 1.2rem;
          cursor: pointer;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: 0.2s;
        }

        .qty-btn:hover { color: #2563eb; }

        .qty-val { font-weight: bold; min-width: 20px; text-align: center; }

        .remove-btn {
          color: #ff4d4f;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 0.9rem;
          margin-top: 8px;
        }

        /* Summary Sidebar */
        .cart-summary {
          background: #fff;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          height: fit-content;
          position: sticky;
          top: 20px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 1rem;
        }

        .total-row {
          border-top: 1px solid #eee;
          padding-top: 15px;
          margin-top: 15px;
          font-weight: bold;
          font-size: 1.3rem;
        }

        .checkout-btn {
          width: 100%;
          padding: 15px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          margin-top: 20px;
          transition: 0.3s;
        }

        .checkout-btn:hover { background: #1d4ed8; }

        .empty-cart {
          text-align: center;
          padding: 50px;
        }

        /* Responsive Breakpoint */
        @media (max-width: 850px) {
          .cart-layout { grid-template-columns: 1fr; }
          .cart-summary { position: static; }
        }
      `}</style>

      <h2 className="cart-title">Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button className="checkout-btn" style={{width: 'auto'}} onClick={() => window.history.back()}>Go Back Shopping</button>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Left Column: Items */}
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="item-img" />
                <div className="item-details">
                  <h3>{item.title}</h3>
                  <p className="item-price">₹ {item.price}</p>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
                
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                  <span className="qty-val">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                </div>

                <div className="item-total" style={{minWidth: '80px', textAlign: 'right', fontWeight: 'bold'}}>
                  ₹ {item.price * item.qty}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Items ({cart.length})</span>
              <span>₹ {total}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span style={{color: '#059669'}}>FREE</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>₹ {total}</span>
            </div>
            <button className="checkout-btn" onClick={() => setShow(true)}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      {show && <CheckoutModal goOrders={goOrders} closeModal={() => setShow(false)} />}
    </div>
  );
}

export default CartPage;