import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import TopHeader from "./Components/TopHeader";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import LaptopCards from "./Components/Laptopcards";
import LaptopDetail from "./Page/LaptopDetail";
import Home from "./Page/Home";
import Register from "./Page/Register";
import Signin from "./Page/Signin";
import CartPage from "./Page/CartPage";
import CheckoutPage from "./Page/CheckoutPage";
import PaymentSuccess from "./Page/PaymentSuccess";
import PaymentFailure from "./Page/PaymentFailure";
import BrandsPage from "./Page/BrandsPage"; 
import Blogs from "./Page/Blogs";
import Searchbar from "./Page/Searchbar";
import Dashboard from "./Page/Dashboard";  

import { CartProvider } from "./Page/CartContext";  
import "./App.css";

function Layout({ children }) {
  const location = useLocation();
  const hideLayout = location.pathname === "/dashboard"; 

  return (
    <>
      {!hideLayout && <TopHeader />}
      {!hideLayout && <Navbar />}

      {children}

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/laptops" element={<LaptopCards />} />
            <Route path="/laptops/:id" element={<LaptopDetail />} />
            <Route path="/cart" element={<CartPage />} /> 
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-failure" element={<PaymentFailure />} />
            <Route path="/brands" element={<BrandsPage />} /> 
            <Route path="/blogs" element={<Blogs />} /> 
            <Route path="/search" element={<Searchbar />} /> 
            <Route path="/dashboard" element={<Dashboard />} /> {/* ✅ */}
          </Routes>
        </Layout>
      </Router>
    </CartProvider>
  );
}

export default App;
