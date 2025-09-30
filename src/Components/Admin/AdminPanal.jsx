import React, { useState } from "react";
import {
  Bell,
  Menu,
  UserPlus,
  CardSim,
  Image as ImageIcon,
  CircleUserRound,
  Contact,
  Beaker,
} from "lucide-react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import Logo from "../../images/logo.jpg";

const AdminPanel = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    {
      id: "banner",
      name: "Banner",
      icon: <ImageIcon size={20} />,
      path: "/admin/banner",
    },
     {
      id: "testimonials",
      name: "Testimonials",
      icon: <Beaker size={20} />,
      path: "/admin/testimonials",
    },
    {
      id: "services",
      name: "Services",
      icon: <CardSim size={20} />,
      path: "/admin/services",
    },
    {
      id: "product",
      name: "Product",
      icon: <ImageIcon size={20} />,
      path: "/admin/product",
    },
    {
      id: "contact",
      name: "Contact-Cards",
      icon: <CircleUserRound />,
      path: "/admin/contactcards",
    },
    {
      id: "contactform",
      name: "Contact Form",
      icon: <Contact />,
      path: "/admin/contact-form",
    },
   
  ];

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn"); // Remove login status
    navigate("/login"); // Redirect to login page
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-30 w-64 bg-[#016630] text-white flex flex-col justify-between transition-all duration-300 ease-in-out ${
          sidebarOpen ? "ml-0" : "-ml-64"
        } md:ml-0`}
      >
        <div>
          {/* Logo */}
          <div className="p-4 border-b border-[#016630]">
            <div className="flex items-center">
              <img src={Logo} alt="" className="h-20 w-28" />
              <div>
                <h1 className="text-xl font-bold">Maruthi Furniture</h1>
                <p className="text-[#ccb28b] text-sm">Admin Panel</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4">
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className={`w-full flex items-center p-3 rounded-lg transition-all ${
                      location.pathname === item.path
                        ? "bg-[#ccb28b] text-[#016630] shadow-md"
                        : "text-gray-200 hover:bg-[#016630] hover:text-white"
                    }`}
                  >
                    <span
                      className={`${
                        location.pathname === item.path
                          ? "text-[#016630]"
                          : "text-[#ccb28b]"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="ml-3 font-medium">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Logout Button */}
        <div className="p-4">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 rounded text-white font-semibold"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10 border-b border-gray-200">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="mr-4 text-gray-500 focus:outline-none md:hidden"
              >
                <Menu size={24} />
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-1 text-gray-500 hover:text-[#016630]">
                <Bell size={24} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="flex items-center">
                <div className="w-8 h-8 bg-[#016630] rounded-full flex items-center justify-center text-white font-semibold">
                  
                </div>
                <span className="ml-2 text-gray-700">Admin</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
