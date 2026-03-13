import React, { useState, useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function CheckoutModal({ goOrders, closeModal }) {
  // 1. Destructure setCart from your Context
  const { cart, setOrders, setCart } = useContext(StoreContext);

  const [form, setForm] = useState({
    name: "",
    address: "",
    contact: "",
    state: "",
    email: "",
    country: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const submit = (e) => {
    e.preventDefault(); 
    
    // 1. Validation
    if (!form.name || !form.email || !form.address) {
      return alert("Please fill in all required fields");
    }

    // 2. Create the Order Object
    const newOrder = {
      id: Date.now(), 
      items: [...cart], // Move current cart items to this order
      user: form,       // Save the address/contact details
      date: new Date().toLocaleString(),
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0)
    };

    // 3. Update Global State via Context
    setOrders((prev) => [...prev, newOrder]);
    setCart([]); // This removes the items from the Cart Page

    // 4. UI Actions
    closeModal(); // Automatically closes the popup
    goOrders();   // Automatically navigates to the Orders page
  };

  return (
    <div className="modal-overlay">
      {/* ... Your existing <style> block remains exactly the same ... */}
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(4px);
        }
        .modal-content {
          background: white;
          width: 90%;
          max-width: 550px;
          padding: 30px;
          border-radius: 20px;
          position: relative;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
          animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .close-x {
          position: absolute;
          top: 20px;
          right: 20px;
          background: #f3f4f6;
          border: none;
          font-size: 1.5rem;
          width: 35px;
          height: 35px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: 0.2s;
        }
        .close-x:hover { background: #fee2e2; color: #ef4444; }
        .modal-header { margin-bottom: 25px; }
        .modal-header h3 { margin: 0; font-size: 1.5rem; color: #111827; }
        .modal-header p { color: #6b7280; font-size: 0.9rem; margin-top: 5px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .full-width { grid-column: span 2; }
        .input-group { display: flex; flex-direction: column; gap: 5px; }
        .input-group label { font-size: 0.85rem; font-weight: 600; color: #374151; }
        .input-group input { padding: 12px; border: 1.5px solid #e5e7eb; border-radius: 10px; font-size: 1rem; transition: all 0.2s; }
        .input-group input:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
        .submit-btn { width: 100%; margin-top: 25px; padding: 14px; background: #2563eb; color: white; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: background 0.2s; }
        .submit-btn:hover { background: #1d4ed8; }
        @media (max-width: 500px) { .form-grid { grid-template-columns: 1fr; } .full-width { grid-column: span 1; } }
      `}</style>

      <div className="modal-content">
        <button className="close-x" onClick={closeModal}>&times;</button>
        
        <div className="modal-header">
          <h3>Shipping Details</h3>
          <p>Please enter your information to complete the order.</p>
        </div>

        <form onSubmit={submit} className="form-grid">
          <div className="input-group">
            <label>Full Name</label>
            <input name="name" placeholder="John Doe" required onChange={handleChange} />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input name="email" type="email" placeholder="john@example.com" required onChange={handleChange} />
          </div>

          <div className="input-group full-width">
            <label>Street Address</label>
            <input name="address" placeholder="123 Shopping St." required onChange={handleChange} />
          </div>

          <div className="input-group">
            <label>Contact Number</label>
            <input name="contact" placeholder="+91 98765 43210" required onChange={handleChange} />
          </div>

          <div className="input-group">
            <label>State</label>
            <input name="state" placeholder="Tamil Nadu" required onChange={handleChange} />
          </div>

          <div className="input-group">
            <label>Country</label>
            <input name="country" placeholder="India" required onChange={handleChange} />
          </div>

          <button type="submit" className="submit-btn">
            Confirm Order
          </button>
        </form>
      </div>
    </div>
  );
}

export default CheckoutModal;