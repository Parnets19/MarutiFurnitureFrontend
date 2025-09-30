import React, { useEffect, useState } from "react";
import AOS from "aos";
import axios from "axios";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";

const Home = () => {
  const navigate = useNavigate();

  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [testimonialData, setTestimonialData] = useState([]);

  // ✅ Fetch testimonials
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await axios.get("http://localhost:5005/api/testimonials");
        setTestimonialData(res.data);
      } catch (error) {
        console.log("Error fetching testimonials:", error);
        // Set fallback testimonial data
        setTestimonialData([
          {
            _id: "1",
            name: "John Doe",
            designation: "Home Owner",
            text: "Excellent quality furniture that transformed our living space completely!"
          },
          {
            _id: "2", 
            name: "Sarah Smith",
            designation: "Interior Designer",
            text: "The craftsmanship and attention to detail is remarkable. Highly recommended!"
          }
        ]);
      }
    };
    fetchTestimonials();
  }, []);

  // ✅ Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/contact");
  };

  // ✅ Fetch banners
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5005/api/banners");
        console.log("Banners data:", res.data);
        setBanners(res.data);
        
        if (res.data.length > 0) {
          setCurrentIndex(0);
        }
      } catch (error) {
        console.log("Error while fetching banners:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  // ✅ Hero slider effect - Only run when banners are available
  useEffect(() => {
    if (banners.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) =>
          prevIndex === banners.length - 1 ? 0 : prevIndex + 1
        );
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [banners]);

  // ✅ Testimonial slider effect
  useEffect(() => {
    if (testimonialData.length > 1) {
      const interval = setInterval(() => {
        setTestimonialIndex((prevIndex) =>
          prevIndex === testimonialData.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonialData]);

  // ✅ If still loading, show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-center py-10 text-xl">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* ✅ Hero Section - Only backend banners */}
   <section className="relative w-full h-[500px] overflow-hidden">
  {banners.length > 0 ? (
    banners.map((item, index) => (
      <div
        key={item._id || index}
        className={`absolute inset-0 transition-opacity duration-1000 ${
          index === currentIndex ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Background image */}
        <img
          src={`http://localhost:5005/banner/${item.image}`}
          alt={`Hero ${index + 1}`}
          className="w-full h-full object-cover absolute inset-0 z-0"
        />

        {/* Dark overlay (for text readability) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent z-10"></div>

        {/* ✅ Text content (above image + overlay) */}
        <div className="relative z-20 flex items-center justify-start h-full pl-8 md:pl-16">
          <div className="text-white max-w-lg">
            <p
              className="text-6xl md:text-8xl lg:text-9xl font-light italic opacity-90 mb-4"
              style={{ fontFamily: "serif", lineHeight: "1.1" }}
            >
              {item.title}
            </p>
            <p className="text-2xl md:text-3xl font-light mb-6 opacity-80">
              {item.text}
            </p>
            <p className="text-lg md:text-xl opacity-70 leading-relaxed mb-8 max-w-md">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    ))
  ) : (
    <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
      <div className="text-center text-gray-600">
        <p className="text-xl">No banners available</p>
      </div>
    </div>
  )}

  {/* Navigation dots */}
  {banners.length > 1 && (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-30">
      {banners.map((_, index) => (
        <button
          key={index}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            index === currentIndex ? "bg-white" : "bg-white/50"
          }`}
          onClick={() => setCurrentIndex(index)}
        />
      ))}
    </div>
  )}
</section>

      {/* ✅ Customer Testimonials Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight text-center">
              OUR CUSTOMERS SAY
            </h2>
            <div className="flex justify-center mt-4">
              <div className="text-6xl text-gray-200 font-serif">"</div>
            </div>
          </div>

          {/* Testimonial Content */}
          {testimonialData.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left - Testimonial */}
              <div>
                <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6 min-h-[120px]">
                  "{testimonialData[testimonialIndex]?.text}"
                </blockquote>

                <div className="border-b border-gray-200 pb-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-1 uppercase tracking-wide">
                    {testimonialData[testimonialIndex]?.name}
                  </h4>
                  <p className="text-gray-500 text-sm">
                    {testimonialData[testimonialIndex]?.designation}
                  </p>
                </div>
              </div>

              {/* Right - Navigation Arrows */}
              <div className="flex justify-end items-start space-x-4 mt-2">
                <button
                  onClick={() =>
                    setTestimonialIndex((prevIndex) =>
                      prevIndex === 0 ? testimonialData.length - 1 : prevIndex - 1
                    )
                  }
                  className="p-3 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors duration-300"
                >
                  <svg
                    className="w-6 h-6 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                <button
                  onClick={() =>
                    setTestimonialIndex((prevIndex) =>
                      prevIndex === testimonialData.length - 1 ? 0 : prevIndex + 1
                    )
                  }
                  className="p-3 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors duration-300"
                >
                  <svg
                    className="w-6 h-6 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No testimonials available yet.</p>
            </div>
          )}

          {/* Testimonial navigation dots */}
          {testimonialData.length > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              {testimonialData.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === testimonialIndex ? "bg-gray-900" : "bg-gray-300"
                  }`}
                  onClick={() => setTestimonialIndex(index)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ✅ Call to Action Section */}
      <section className="bg-gray-900 py-16">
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
              onClick={handleClick}
            >
              Start Your Project
            </button>
            <button 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-300"
              onClick={() => navigate('/products')}
            >
              View More Work
            </button>
          </div>
        </div>
      </section>

      {/* ✅ Contact Section */}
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

export default Home;