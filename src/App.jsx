import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import Navbar from "./components/Navbar";

function App() {

return (

<div>

{/* <h1>Ecommerce Store</h1> */}

{/* <nav style={{marginBottom:"20px"}}>

<Link to="/products">Products</Link> |{" "}
<Link to="/cart">Cart</Link> |{" "}
<Link to="/orders">Orders</Link>

</nav> */}

<Navbar/>

<Routes>

<Route path="/" element={<ProductPage/>} />

<Route path="/products" element={<ProductPage/>} />

<Route path="/cart" element={<CartPage/>} />

<Route path="/orders" element={<OrdersPage/>} />

</Routes>

</div>

)

}

export default App;