import React, { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";

function OrdersPage() {
  const { orders, setOrders } = useContext(StoreContext);
  
  // Track which order is currently being edited
  const [editingId, setEditingId] = useState(null);
  const [tempAddress, setTempAddress] = useState("");

  const removeOrder = (id) => {
    if (window.confirm("Are you sure you want to delete this order record?")) {
      setOrders(orders.filter((o) => o.id !== id));
    }
  };

  // Switch to edit mode
  const startEditing = (id, currentAddress) => {
    setEditingId(id);
    setTempAddress(currentAddress);
  };

  // Save the new address to context
  const saveAddress = (id) => {
    setOrders(
      orders.map((o) =>
        o.id === id ? { ...o, user: { ...o.user, address: tempAddress } } : o
      )
    );
    setEditingId(null); // Exit edit mode
  };

  return (
    <div className="orders-container">
      <style>{`
        .orders-container { padding: 40px 20px; max-width: 1000px; margin: 0 auto; font-family: 'Inter', sans-serif; }
        .orders-header { margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
        .orders-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        .order-card { background: #fff; border-radius: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); padding: 24px; border: 1px solid #f3f4f6; }
        
        .order-top { display: flex; justify-content: space-between; border-bottom: 1px solid #f3f4f6; padding-bottom: 15px; margin-bottom: 15px; }
        .order-id { font-weight: 700; color: #2563eb; font-size: 0.9rem; }
        
        .user-info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 20px; }
        .info-item label { display: block; font-size: 0.75rem; text-transform: uppercase; color: #9ca3af; font-weight: 600; margin-bottom: 4px; }
        .info-item p { margin: 0; color: #1f2937; font-weight: 500; }

        /* Inline Edit Field */
        .address-edit-input {
          width: 100%;
          padding: 8px;
          border: 2px solid #2563eb;
          border-radius: 6px;
          font-family: inherit;
          font-size: 0.9rem;
          margin-top: 5px;
        }

        .items-preview { background: #f9fafb; padding: 12px; border-radius: 8px; margin-bottom: 20px; }
        .item-row { display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 5px; color: #4b5563; }

        .order-actions { display: flex; gap: 10px; justify-content: flex-end; }
        .btn { padding: 8px 16px; border-radius: 8px; font-size: 0.85rem; font-weight: 600; cursor: pointer; border: none; transition: 0.2s; }
        .btn-edit { background: #eff6ff; color: #2563eb; }
        .btn-save { background: #059669; color: white; }
        .btn-remove { background: #fef2f2; color: #ef4444; }
        
        .empty-state { text-align: center; padding: 60px; color: #6b7280; }
      `}</style>

      <div className="orders-header">
        <h2>Your Orders</h2>
        <span style={{ color: "#6b7280" }}>{orders.length} orders found</span>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <h3>No orders yet</h3>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-top">
                <span className="order-id">ORDER {order.orderId || `#${order.id}`}</span>
                <span style={{ color: "#6b7280", fontSize: "0.85rem" }}>{order.date}</span>
              </div>

              <div className="user-info-grid">
                <div className="info-item">
                  <label>Customer</label>
                  <p>{order.user.name}</p>
                </div>
                <div className="info-item">
                  <label>Email</label>
                  <p>{order.user.email}</p>
                </div>

                {/* ADDRESS FIELD - Static or Editable */}
                <div className="info-item" style={{ gridColumn: "span 1" }}>
                  <label>Shipping Address</label>
                  {editingId === order.id ? (
                    <input
                      className="address-edit-input"
                      value={tempAddress}
                      onChange={(e) => setTempAddress(e.target.value)}
                      autoFocus
                    />
                  ) : (
                    <p>{order.user.address}</p>
                  )}
                </div>

                <div className="info-item">
                  <label>Total Amount</label>
                  <p style={{ color: "#059669", fontWeight: "700" }}>₹ {order.total}</p>
                </div>
              </div>

              <div className="items-preview">
                <label style={{ fontSize: "0.7rem", fontWeight: "700", color: "#6b7280", display: "block", marginBottom: "8px" }}>ITEMS</label>
                {order.items?.map((item) => (
                  <div key={item.id} className="item-row">
                    <span>{item.title} (x{item.qty})</span>
                    <span>₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              <div className="order-actions">
                {editingId === order.id ? (
                  <>
                    <button className="btn btn-save" onClick={() => saveAddress(order.id)}>
                      Save Changes
                    </button>
                    <button className="btn" style={{background: '#eee'}} onClick={() => setEditingId(null)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button className="btn btn-edit" onClick={() => startEditing(order.id, order.user.address)}>
                    Update Address
                  </button>
                )}
                <button className="btn btn-remove" onClick={() => removeOrder(order.id)}>
                  Cancel Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;