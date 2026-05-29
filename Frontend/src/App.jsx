import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signin from "../Pages/Signin";
import Login from "../Pages/Login";
import Products from "../Pages/Products";
import Navbar from "../Pages/Navbar";
import Cart from "../Pages/Cart";
import Home from "../Pages/Home"
import ProductDetails from "../Pages/ProductDetails"
import Checkout from "../Pages/Checkout";
import Success from "../Pages/Success";

const App = () => {

  const [cart, setCart] = useState([]);

  return (
    <div>

      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/Login" element={<Login />} />

          <Route path="/Products" element={<Products cart={cart} setCart={setCart} />}
          />

          <Route path="/Cart"element={<Cart cart={cart} setCart={setCart} />}/>

          <Route path="/ProductDetails" element={<ProductDetails />} />

          <Route path="/Checkout" element={<Checkout />} />

          <Route path="/Success" element={<Success />} />

          <Route path="/" element={<Signin />} />

          

          <Route path="/Signin" element={<Signin />} />

          
          

          
          

          

        </Routes>

      </BrowserRouter>

    </div>
  );
};

export default App;