import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header.jsx";
import Home from "./Components/Home.jsx";
import Contact from "./Components/Contact.jsx";
import Services from "./Components/Services .jsx";
import Product from "./Components/Product.jsx";
import Testimonials from "./Components/Testimonials.jsx";
import Footer from "./Components/Footer.jsx";

import Login from "./Components/Admin/AdminLogin.jsx";

// Admin pages
import AdminPanel from "./Components/Admin/AdminPanal.jsx";
import BannerPage from "./Components/Admin/AdminBanner.jsx";
import ServicesPage from "./Components/Admin/AdminServices.jsx";
import ProductPage from "./Components/Admin/AdminProduct.jsx";
import ContactCardPage from "./Components/Admin/AdminContactCard.jsx";
import ContactFormPage from "./Components/Admin/AdminContactPanel.jsx";
import TestimonialsPage from "./Components/Admin/AdminTestimonials.jsx";

import ProtectedRoute from "./Components/ProtectedRoute.jsx";

// WhatsApp Floating Button Component
function WhatsAppButton() {
  // Replace with your WhatsApp number (include country code without + or -)
  // Example: For +91 1234567890, use "911234567890"
  const phoneNumber = "919739477196";

  // Optional: Default message when chat opens
const message = "Hello! I’m interested in your furniture collection and would love to know more about your designs, pricing, and delivery options.";

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 z-50"
      aria-label="Contact us on WhatsApp"
      style={{
        width: "60px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{ width: "32px", height: "32px" }}
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </button>
  );
}

function MainLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <WhatsAppButton />
      {/* <Footer /> */}
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ Login Page */}
        <Route path="/login" element={<Login />} />

        {/* ✅ Admin Routes (protected) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        >
          <Route path="banner" element={<BannerPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="product" element={<ProductPage />} />
          <Route path="contactcards" element={<ContactCardPage />} />
          <Route path="contact-form" element={<ContactFormPage />} />
          <Route path="testimonials" element={<TestimonialsPage />} />
        </Route>

        {/* ✅ Public Website */}
        <Route
          path="*"
          element={
            <MainLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/product" element={<Product />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </MainLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
