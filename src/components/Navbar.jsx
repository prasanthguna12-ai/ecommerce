import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { StoreContext } from "../context/StoreContext";


function Navbar() {
  const { search, setSearch } = useContext(StoreContext);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", search);
  };

  return (
    <nav className="navbar-container">
      <style>{`
        .navbar-container {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          padding: 12px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: 'Inter', -apple-system, sans-serif;
          transition: all 0.3s ease;
        }

        .logo-section {
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 800;
          color: #1a1a1a;
          letter-spacing: -0.5px;
          margin: 0;
        }

        .nav-links {
          display: flex;
          gap: 25px;
        }

        .nav-links a {
          text-decoration: none;
          color: #4b5563;
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.2s;
          position: relative;
        }

        .nav-links a:hover {
          color: #2563eb;
        }

        /* Hover underline effect */
        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #2563eb;
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: #f3f4f6;
          padding: 6px 14px;
          border-radius: 50px;
          border: 1px solid transparent;
          transition: all 0.3s ease;
          width: 250px;
        }

        .search-box:focus-within {
          background: #fff;
          border-color: #2563eb;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
          width: 300px;
        }

        .search-box input {
          border: none;
          background: transparent;
          outline: none;
          font-size: 0.9rem;
          width: 100%;
          color: #1f2937;
        }

        .search-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #6b7280;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          padding: 0 5px;
        }

        .search-btn:hover {
          color: #2563eb;
        }

        @media (max-width: 850px) {
          .navbar-container {
            padding: 15px 20px;
            flex-direction: column;
            gap: 15px;
          }
          .search-box {
            width: 100%;
          }
          .search-box:focus-within {
            width: 100%;
          }
        }
      `}</style>

      <Link to="/" className="logo-section">
        <h2 className="logo-text">MyShop🛒</h2>
      </Link>

      <div className="nav-links">
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
      </div>

      <form className="search-box" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="search-btn">
          🔍
        </button>
      </form>
    </nav>
  );
}

export default Navbar;