import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary">
              Maruthi Furniture
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Crafting premium quality furniture for over 25 years. We transform
              houses into homes with our elegant and durable furniture
              collections.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">
              Quick Links
            </h4>
            <div className="space-y-2">
              <Link
                to="/"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Home
              </Link>
              <Link
                to="/products"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Products
              </Link>
              <Link
                to="/about"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Product Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">
              Categories
            </h4>
            <div className="space-y-2">
              <Link
                to="/products/sofas"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Sofas & Seating
              </Link>
              <Link
                to="/products/dining"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Dining Sets
              </Link>
              <Link
                to="/products/bedroom"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Bedroom
              </Link>
              <Link
                to="/products/storage"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Storage Solutions
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  Address varanasi main road , TC Palya , KR Puram
                  <br />
                  Bangalore, Karnataka 560016
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-muted-foreground text-sm">+91 9108899748</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  tanmayiconsulting@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Maruthi Furniture. All rights reserved. | Crafted with care
            for your home.
          </p>
        </div>
      </div>
    </footer>
  );
}
