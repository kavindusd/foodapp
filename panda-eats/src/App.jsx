import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import FoodsPage from './Pages/FoodPage';
import FoodDetails from './Pages/FoodDetails';
import Home from './Pages/Home';
import CartPage from './Pages/CartPage';
import CheckoutPage from './Pages/checkoutPage';
import Footer from './components/Footer';
import ContactPage from './Pages/ContactPage';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/foods" element={<FoodsPage />} />
        <Route path="/product/:id" element={<FoodDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App