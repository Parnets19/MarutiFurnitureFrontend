// src/Components/Contact.jsx
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [contactcards, setcontactcard] = useState([]);

  useEffect(() => {
    fetchContactCard();
  }, []);

  const fetchContactCard = async () => {
    try {
      const res = await axios.get(
        "https://marutifurniture.onrender.com/api/contactcards"
      );
      setcontactcard(res.data);
    } catch (error) {
      console.error("Error while fetching contactcards", error);
    }
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
 
    // Validate phone number on frontend
    const phoneRegex = /^[0-9+\-\s()]+$/; // Basic phone number validation

    if (!formData.phone.trim() || !phoneRegex.test(formData.phone)) {
      setError("Please enter a valid phone number");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5005/api/contactforms",
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(), // Ensure phone is trimmed
          message: formData.message.trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setSuccess(response.data.message);
      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch (err) {
      console.error("Full error:", err);
      console.error("Error response:", err.response);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: `url('https://i.pinimg.com/736x/25/ff/89/25ff89b39b35ab52de52cde86ca28664.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundColor: "#f5f1e9", // Fallback color
      }}
    >
      {/* Hero Section */}
      <section className="relative w-full h-[520px] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://d3dfw9zzh7q6yv.cloudfront.net/wp-content/uploads/2025/06/1EA-87.jpg')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-4xl md:text-6xl text-white font-bold text-center px-4">
              Contact Maruthi Furniture
            </h1>
          </div>
        </div>
      </section>

      {contactcards.map((item, index) => (
        <section
          key={item._id || index}
          className="container mx-auto px-4 py-12 bg-white/95"
        >
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
            data-aos="fade-up"
          >
            {/* Contact Info */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h2>
              <p className="text-gray-600 mb-6">{item.title}</p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Address
                  </h3>
                  <p className="text-gray-600 flex items-center gap-2">
                    <FiMapPin className="text-green-600 text-xl" />{" "}
                    {item.address}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
                  <p className="text-gray-600 flex items-center gap-2">
                    <FiPhone className="text-green-600 text-xl" /> {item.phone}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                  <p className="text-gray-600 flex items-center gap-2">
                    <FiMail className="text-green-600 text-xl" /> {item.email}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Follow Us
                  </h3>
                  <div className="flex space-x-4 mt-2">
                    <a
                      href={item.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a
                      href={item.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                    <a
                      href={item.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Send a Message
              </h2>

              {success && (
                <p className="text-green-600 font-semibold mb-4">{success}</p>
              )}
              {error && (
                <p className="text-red-600 font-semibold mb-4">{error}</p>
              )}

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black font-semibold mb-2">
                    Phone
                  </label>
                  <div className="flex items-center">
                    <span className="text-black mr-2">🇮🇳</span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your phone"
                      className="flex-1 p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-600"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    rows={6}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
                >
                  {loading ? "Send..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-12 bg-white/95 p-4 rounded-lg" data-aos="fade-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Our Location
            </h2>
            <iframe
              title="Maruthi Furniture Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.989112456584!2d77.59456661434468!3d12.971598990999981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670e0f0a0c7%3A0x1234567890abcdef!2s123%20Furniture%20Street%2C%20Bangalore%2C%20Karnataka%20560001!5e0!3m2!1sen!2sin!4v1695379286!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </section>
      ))}
      {/* Contact Info & Form Section */}

      {/* Contact Details Section */}
      <section className="bg-green-100/90 py-12">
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
                <FiMapPin className="text-green-600 text-xl" /> Varanasi main
                road , TC Palya , KR Puram Bangalore 560016
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="text-green-600 text-xl" /> +91 9108899748
              </li>
              <li className="flex items-center gap-2">
                <FiMail className="text-green-600 text-xl" />{" "}
                tanmayiconsulting@gmail.com
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
