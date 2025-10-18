import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo1 from "../images/logo1.jpg";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest(".mobile-menu-container")) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-white shadow-md"
        }`}
      >
        <nav className="container mx-auto px-4 py-3 flex justify-between items-center h-22">
          {/* Logo + Name */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <div className="relative group">
              <img
                src={logo1}
                alt="Maruthi Furniture Logo"
                className="h-14 w-14 md:h-20 md:w-20 object-cover rounded-full shadow-xl transition-transform duration-300 group-hover:scale-105"
              />
              {/* Removed the green dot as requested */}
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg md:text-3xl font-extrabold text-green-800 tracking-wide drop-shadow-md leading-tight">
                Maruthi Furniture
              </h1>
              <span className="text-xs md:text-sm text-green-600 font-medium hidden sm:block">
                Quality & Craftsmanship
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex space-x-8 text-gray-700 font-medium">
            <li>
              <Link
                to="/"
                className="relative px-4 py-2 rounded-lg transition-all duration-300 hover:text-green-600 hover:bg-green-50 group"
              >
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li>
              <Link
                to="/Services"
                className="relative px-4 py-2 rounded-lg transition-all duration-300 hover:text-green-600 hover:bg-green-50 group"
              >
                Services
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li>
              <Link
                to="/Product"
                className="relative px-4 py-2 rounded-lg transition-all duration-300 hover:text-green-600 hover:bg-green-50 group"
              >
                Products
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li>
              <Link
                to="/testimonials"
                className="relative px-4 py-2 rounded-lg transition-all duration-300 hover:text-green-600 hover:bg-green-50 group"
              >
                Testimonials
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li>
              <Link
                to="/Contact"
                className="relative px-4 py-2 rounded-lg transition-all duration-300 hover:text-green-600 hover:bg-green-50 group"
              >
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          </ul>

          {/* Desktop Contact Info */}
          <div className="hidden lg:flex flex-col items-end text-right text-gray-600 space-y-1">
            <a
              href="tel:+919108899748"
              className="text-black font-semibold hover:text-green-600 transition-colors duration-300 flex items-center space-x-2 group"
            >
              <svg
                className="w-4 h-4 group-hover:animate-pulse"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span>+91 9739477196</span>
            </a>
            <a
              href="mailto:marutifurniture2000@gmail.com"
              className="hover:text-green-600 transition-colors duration-300 flex items-center space-x-2 group text-sm"
            >
              <svg
                className="w-4 h-4 group-hover:animate-pulse"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span>marutifurniture2000@gmail.com</span>
            </a>
          </div>

          {/* Beautiful Hamburger Menu Button */}
          <div className="lg:hidden mobile-menu-container">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-green-600 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between items-center">
                <span
                  className={`w-full h-0.5 bg-white transform transition-all duration-300 origin-center ${
                    isOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                ></span>
                <span
                  className={`w-full h-0.5 bg-white transition-all duration-300 ${
                    isOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
                  }`}
                ></span>
                <span
                  className={`w-full h-0.5 bg-white transform transition-all duration-300 origin-center ${
                    isOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          className={`lg:hidden fixed inset-0 bg-black transition-opacity duration-300 ${
            isOpen ? "opacity-50 visible" : "opacity-0 invisible"
          }`}
          style={{ top: "88px" }}
        ></div>

        {/* Enhanced Mobile Menu */}
        <div
          className={`lg:hidden mobile-menu-container fixed left-0 right-0 bg-white transform transition-all duration-300 ease-out ${
            isOpen
              ? "translate-y-0 opacity-100 visible shadow-2xl"
              : "-translate-y-4 opacity-0 invisible"
          }`}
          style={{ top: "88px" }}
        >
          <div className="container mx-auto px-4 py-6">
            <ul className="space-y-4">
              {[
                {
                  to: "/",
                  label: "Home",
                  icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
                },
                {
                  to: "/Services",
                  label: "Services",
                  icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
                },
                {
                  to: "/Product",
                  label: "Products",
                  icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
                },
                {
                  to: "/testimonials",
                  label: "Testimonials",
                  icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
                },
                {
                  to: "/Contact",
                  label: "Contact",
                  icon: "M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                },
              ].map((item, index) => (
                <li
                  key={item.to}
                  className={`transform transition-all duration-300 ${
                    isOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-4 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <Link
                    to={item.to}
                    className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 transition-all duration-300 group"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-500 transition-colors duration-300">
                      <svg
                        className="w-5 h-5 text-green-600 group-hover:text-white transition-colors duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={item.icon}
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium text-lg group-hover:text-green-700 transition-colors duration-300">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Contact Info */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-green-800 font-semibold mb-4 text-lg">
                Get in Touch
              </h3>
              <div className="space-y-3">
                <a
                  href="tel:+919108899748"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-green-50 transition-colors duration-300 group"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium group-hover:text-green-700">
                    +91 9739477196
                  </span>
                </a>
                <a
                  href="mailto:marutifurniture2000@gmail.com"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-green-50 transition-colors duration-300 group"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm group-hover:text-green-700">
                    marutifurniture2000@gmail.com
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-22"></div>
    </>
  );
};

export default Header;
