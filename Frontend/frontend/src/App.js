import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Home from "./pages/Home";

import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import { CartProvider } from "./context/CartContext";
import Admin from "./pages/Admin";
import Kitchen from "./pages/Kitchen";

function App() {

  return (

    <CartProvider>

      <BrowserRouter>

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/menu" element={<Menu />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />

          <Route path="/admin" element={<Admin />} />

          <Route path="/kitchen" element={<Kitchen />} />

        </Routes>

      </BrowserRouter>

    </CartProvider>

  );
}

export default App;
