import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  User,
  LogOut,
  Smartphone,
  Monitor,
} from "lucide-react";

import { useStore } from "../../store/useStore";
import SearchModal from "../common/SearchModal";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();

  const { getCartCount, wishlist, setSearchQuery } = useStore();
  const cartCount = getCartCount();

  // =============================
  // ✔️ قراءة isAdmin من user داخل localStorage
  // =============================
  const storedUser = localStorage.getItem("user");
  const isAdmin = storedUser ? JSON.parse(storedUser).isAdmin : false;

  // =============================
  // ✔️ Logout الصحيح
  // =============================
  const handleAdminLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/admin-login";
  };

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-reaper-black/95 backdrop-blur-md border-b border-reaper-bone/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* LOGO */}
            <Link to="/" className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-xl sm:text-2xl lg:text-3xl font-serif font-black text-reaper-gold"
              >
                THE REAPER
              </motion.div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-medium transition-colors duration-300 hover:text-reaper-gold ${
                    location.pathname === link.path
                      ? "text-reaper-gold"
                      : "text-reaper-bone"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop Icons */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Search */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchQuery("");
                  setIsSearchOpen(true);
                }}
                className="p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
              >
                <Search size={22} />
              </motion.button>

              {/* Cart */}
              <Link to="/cart" className="relative">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
                >
                  <ShoppingCart size={22} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-reaper-crimson text-reaper-bone text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </motion.div>
              </Link>

              {/* Wishlist */}
              <Link to="/wishlist" className="relative">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
                >
                  <Heart size={22} />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-reaper-gold text-reaper-black text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </motion.div>
              </Link>

              {/* VIEW MODE */}
              <div className="flex items-center space-x-3 ml-2">
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    document.documentElement.classList.add("view-mobile");
                    document.documentElement.classList.remove("view-desktop");
                  }}
                  className="p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
                >
                  <Smartphone size={22} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    document.documentElement.classList.add("view-desktop");
                    document.documentElement.classList.remove("view-mobile");
                  }}
                  className="p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
                >
                  <Monitor size={22} />
                </motion.button>
              </div>

              {/* ADMIN */}
              {isAdmin ? (
                <>
                  <Link to="/admin">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
                    >
                      <User size={22} />
                    </motion.div>
                  </Link>

                  <button
                    onClick={handleAdminLogout}
                    className="p-2 text-reaper-bone hover:text-reaper-crimson transition-colors duration-300"
                  >
                    <LogOut size={22} />
                  </button>
                </>
              ) : (
                <Link to="/admin-login">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
                  >
                    <User size={22} />
                  </motion.div>
                </Link>
              )}
            </div>

            {/* Mobile Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 right-0 w-3/4 sm:w-1/2 h-full bg-reaper-black border-l border-reaper-bone/20 z-50 p-6 overflow-y-auto"
        >
          {/* Close */}
          <div className="flex justify-end mb-6">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-reaper-bone hover:text-reaper-gold"
            >
              <X size={26} />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-lg font-medium ${
                  location.pathname === link.path
                    ? "text-reaper-gold"
                    : "text-reaper-bone"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="my-6 border-t border-reaper-bone/20"></div>

          {/* Actions */}
          <div className="flex flex-col space-y-6">
            {/* Search */}
            <button
              onClick={() => {
                setSearchQuery("");
                setIsSearchOpen(true);
              }}
              className="flex items-center space-x-3 text-reaper-bone hover:text-reaper-gold"
            >
              <Search size={22} />
              <span>Search</span>
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="flex items-center space-x-3 text-reaper-bone hover:text-reaper-gold"
            >
              <ShoppingCart size={22} />
              <span>Cart ({cartCount})</span>
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="flex items-center space-x-3 text-reaper-bone hover:text-reaper-gold"
            >
              <Heart size={22} />
              <span>Wishlist ({wishlist.length})</span>
            </Link>

            {/* Admin */}
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  className="flex items-center space-x-3 text-reaper-bone hover:text-reaper-gold"
                >
                  <User size={22} />
                  <span>Admin Panel</span>
                </Link>

                <button
                  onClick={handleAdminLogout}
                  className="flex items-center space-x-3 text-reaper-crimson"
                >
                  <LogOut size={22} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/admin-login"
                className="flex items-center space-x-3 text-reaper-bone hover:text-reaper-gold"
              >
                <User size={22} />
                <span>Admin Login</span>
              </Link>
            )}
          </div>
        </motion.div>
      )}

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
};

export default Navbar;
