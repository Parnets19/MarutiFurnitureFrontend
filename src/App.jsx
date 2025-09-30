import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header.jsx";
import Home from "./Components/Home.jsx";
import Contact from "./Components/Contact.jsx";
import Services from "./Components/Services .jsx";
import Product from "./Components/Product.jsx";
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

function MainLayout({ children }) {
  return (
    <>
      <Header />
      {children}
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
          <Route path="testimonials" element={<TestimonialsPage/>}/>
          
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
