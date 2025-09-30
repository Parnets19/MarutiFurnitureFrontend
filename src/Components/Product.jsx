import React, { useState, useEffect } from "react";
import { Star, X } from "lucide-react";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "https://marutifurniture.onrender.com/api/products";

const Product = () => {
  const navigate = useNavigate();
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    product: "",
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from API
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/contact");
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setProducts(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Extract unique categories from products
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const handleEnquiry = (productTitle) => {
    setEnquiryForm({ product: productTitle });
    setShowModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-lg font-semibold text-gray-700">
            Loading products...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg font-semibold mb-4">{error}</p>
          <button
            onClick={fetchProducts}
            className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gray-300"
      style={{
        backgroundImage:
          "url('https://5.imimg.com/data5/SELLER/Default/2023/6/313595856/BZ/PC/NE/57147197/sheesham-wood-rectangular-glass-coffee-table.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Hero Section */}
      <section className="py-40 bg-gray-100 relative overflow-hidden text-center">
        <h1 className="text-5xl lg:text-6xl font-bold mb-4 text-gray-700">
          Premium Furniture Collection
        </h1>
      </section>

      {/* Category Buttons */}
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-3 mb-8 justify-center mt-8">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-full transition-all duration-300 font-medium ${
                category === selectedCategory
                  ? "bg-gray-700 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100 hover:text-gray-900"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-1 lg:grid-cols-3 gap-8">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center py-16">
            <p className="text-xl text-gray-600 mb-4">No products found</p>
            <p className="text-gray-500">
              {selectedCategory === "All"
                ? "No products available at the moment."
                : `No products found in "${selectedCategory}" category.`}
            </p>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <div
              key={product._id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                {product.image ? (
                  <img
                    src={`https://marutifurniture.onrender.com/products/${product.image}`}
                    alt={product.title}
                    className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/400x300?text=No+Image";
                    }}
                  />
                ) : (
                  <div className="w-full h-72 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">No Image</span>
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-black rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 fill-white text-white" />
                </div>
                {product.category && (
                  <div className="absolute top-4 left-4 bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{product.title}</h3>
                {product.paragraph && (
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {product.paragraph}
                  </p>
                )}

                {/* Features */}
                {product.features && product.features.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((feature, index) => (
                      <span
                        key={index}
                        className="text-xs px-2 py-1 bg-gray-200 text-gray-700 border border-gray-300 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                )}

                <button
                  className="w-full bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => handleEnquiry(product.title)}
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6 text-center">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Product Enquiry</h3>
              <button onClick={() => setShowModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-gray-700 text-lg">
              Thank you for showing interest in{" "}
              <strong>{enquiryForm.product}</strong>!
            </p>
            <p className="mt-4 text-gray-600">
              We will contact you soon regarding your enquiry.
            </p>
            <button
              className="mt-6 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-xl"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Call to Action Section */}
      <section className="bg-gray-900/90 py-16 px-6 mt-7">
        <div className="container mx-auto flex flex-col items-center text-center gap-6">
          {/* Text */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Let's work together to create beautiful, functional furniture that
              perfectly fits your lifestyle and vision.
            </p>
          </div>

          {/* Buttons under text in center */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
              onClick={handleCick}
            >
              Start Your Project
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-300">
              View More Work
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-green-100/90 py-12 px-6">
        <div className="container mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Maruthi Furniture
            </h2>
            <p className="text-gray-600 mb-4">
              Crafting premium quality furniture for over 25 years. We transform
              houses into homes with our elegant and durable furniture
              collections.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Facebook
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Instagram
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Twitter
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <a href="#" className="hover:text-gray-900">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-gray-900">
                  Product
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Categories
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <a href="#" className="hover:text-gray-900">
                  Sofas & Seating
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Dining Sets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Bedroom
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Storage Solutions
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Contact Us
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <FiMapPin className="text-green-600 text-xl" />
                Varanasi main road , TC Palya , KR Puram Bangalore 560016
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="text-green-600 text-xl" />
                +91 9108899748
              </li>
              <li className="flex items-center gap-2">
                <FiMail className="text-green-600 text-xl" />
                tanmayiconsulting@gmail.com
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;
