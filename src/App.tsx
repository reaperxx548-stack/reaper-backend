import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/common/FloatingWhatsApp'

// Pages
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import About from './pages/About'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import AdminLogin from './pages/AdminLogin'
import Register from './pages/Register'
import OrderConfirmation from './pages/OrderConfirmation'
import Wishlist from './pages/Wishlist'

// Extra
import SizeChart from './pages/SizeChart'
import ShippingInfo from './pages/ShippingInfo'
import FAQ from './pages/FAQ'
import Returns from './pages/Returns'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'

// 🔥 New Page
import Orders from './pages/Orders'

function App() {

  const isAdmin = localStorage.getItem("isAdmin") === "true"

  return (
    <>
      <Navbar />

      <main>
        <Routes>

          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Wishlist */}
          <Route path="/wishlist" element={<Wishlist />} />

          {/* Extra Static Pages */}
          <Route path="/size-chart" element={<SizeChart />} />
          <Route path="/shipping-info" element={<ShippingInfo />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />

          {/* Auth */}
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Admin */}
          <Route
            path="/admin"
            element={isAdmin ? <Admin /> : <Navigate to="/admin-login" />}
          />

          {/* 🔥 NEW Admin Orders Page */}
          <Route
            path="/admin/orders"
            element={isAdmin ? <Orders /> : <Navigate to="/admin-login" />}
          />

        </Routes>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

export default App
