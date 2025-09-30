// src/Components/Services.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();
  
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "https://marutifurniture.onrender.com/api/services";

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
    fetchServices();
  }, []);

  const handleCick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/contact");
  };

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setServices(res.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching services:", err);
      setError("Failed to load services. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Static data for furniture gallery (you can also move this to backend if needed)
  const furnitureData = [
    {
      image:
        "https://i.pinimg.com/736x/25/ff/89/25ff89b39b35ab52de52cde86ca28664.jpg",
      name: "Modern Living Room Set",
      description:
        "Contemporary living room furniture with neutral tones and elegant styling perfect for modern homes.",
    },
    {
      image:
        "https://content.jdmagicbox.com/quickquotes/images_main/round-mild-steel-modern-centre-table-801327705-39d12jau.jpg?impolicy=queryparam&im=Resize=(360,360),aspect=fit",
      name: "Round Steel Centre Table",
      description:
        "Sleek round centre table made of mild steel with contemporary design for stylish living spaces.",
    },
    {
      image:
        "https://www.decorpot.com/images/306393876mark-your-wishlist-done-with-this-trendy-and-small-coffee-table-design.jpeg",
      name: "Trendy Small Coffee Table",
      description:
        "Compact and stylish coffee table design perfect for small spaces with modern aesthetics.",
    },
    {
      image:
        "https://www.orangetree.in/cdn/shop/articles/Living-and-dining_1_1_1100x_08a44e99-1855-4516-ab82-86bbc86b74a3.jpg?v=1722849622",
      name: "Living & Dining Combo",
      description:
        "Combined living and dining room furniture arrangement showcasing seamless modern design integration.",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button
            onClick={fetchServices}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundColor: "#f5f1e9",
      }}
    >
      {/* Hero Section */}
      <section className="relative w-full h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://dlifeinteriors.com/wp-content/uploads/2022/03/Tangle.jpg')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-4xl md:text-6xl text-white font-bold text-center px-4">
              Our Furniture Services
            </h1>
          </div>
        </div>
      </section>

      {/* Services Section (Dynamic from backend) */}
      <section className="container mx-auto px-4 py-12 bg-white/95">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-900 max-w-2xl mx-auto">
            Explore our premium furniture services designed to transform your
            living spaces with quality and care.
          </p>
        </div>

        {services.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No services available at the moment.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service._id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {service.image && (
                  <img
                    src={`https://marutifurniture.onrender.com/services/${service.image}`}
                    alt={service.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.paragraph}</p>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Call to Action Section */}
      <section className="bg-gray-900/95 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's work together to create beautiful, functional furniture that
            perfectly fits your lifestyle and vision.
          </p>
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
      <section className="bg-green-100/95 py-12">
        <div
          className="container mx-auto px-4 grid md:grid-cols-4 gap-8"
          data-aos="fade-up"
        >
          <div>
            <h2 className="text-2xl font-bold text-green-900 mb-4">
              Maruthi Furniture
            </h2>
            <p className="text-gray-600 mb-4">
              Crafting premium quality furniture for over 25 years. We transform
              houses into homes with our elegant and durable furniture
              collections.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <i className="fab fa-twitter"></i>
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

export default Services;
