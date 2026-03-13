import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function ProductPage({ goCart }) {
  const { products, addToCart, cartItems, search } = useContext(StoreContext);

  // Function to check if a specific product is already in the cart
  const isInCart = (productId) => {
    return cartItems?.some((item) => item.id === productId);
  };

  const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="product-page-wrapper">
      {/* Internal CSS Styles */}
      <style>{`
        .product-page-wrapper {
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          background-color: #f9fafb;
        }

        .header-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .product-grid {
          display: grid;
          gap: 20px;
          /* Responsive: 1 col on mobile, 2 on tablet, 4 on desktop */
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        }

        .product-card {
          background: white;
          border-radius: 15px;
          padding: 16px;
          text-align: center;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s, box-shadow 0.2s;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }

        .img-box {
          height: 150px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }

        .img-box img {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
        }

        .product-card h4 {
          font-size: 1rem;
          color: #1f2937;
          margin: 10px 0;
          height: 40px;
          overflow: hidden;
        }

        .price-tag {
          font-size: 1.25rem;
          font-weight: 700;
          color: #059669;
          margin-bottom: 15px;
        }

        /* The Dynamic Button Logic */
        .btn-base {
          width: 100%;
          padding: 10px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: 2px solid transparent;
        }

        .btn-add {
          background-color: #2563eb;
          color: white;
        }

        .btn-add:hover {
          background-color: #1d4ed8;
        }

        .btn-added {
          background-color: #ecfdf5;
          color: #059669;
          border-color: #10b981;
          cursor: default;
        }

        .go-cart-btn {
          margin-top: 40px;
          background: #111827;
          color: white;
          padding: 12px 24px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
        }
      `}</style>

      <div className="header-section">
        <h2>Featured Products</h2>
        <p>{cartItems?.length || 0} Items in Cart</p>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => {
          const alreadyInCart = isInCart(product.id);
          
          return (
            <div key={product.id} className="product-card">
              <div className="img-box">
                <img src={product.image} alt={product.title} />
              </div>
              
              <h4>{product.title}</h4>
              <p className="price-tag">₹ {product.price}</p>

              <button
                className={`btn-base ${alreadyInCart ? "btn-added" : "btn-add"}`}
                onClick={() => !alreadyInCart && addToCart(product)}
              >
                {alreadyInCart ? "✓ In Cart" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>

      <center>
        <button className="go-cart-btn" onClick={goCart}>
          Proceed to Checkout →
        </button>
      </center>
    </div>
  );
}

export default ProductPage;