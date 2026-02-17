import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const cart = useSelector((state) => state.cart);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          MITKart
        </Link>

        {/* NAV LINKS */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-gray-300 hover:text-white transition font-medium"
          >
            Products
          </Link>

          {/* CART */}
          <Link
            to="/cart"
            className="relative group"
          >
            <FaCartShopping className="text-2xl text-gray-300 group-hover:text-white transition" />

            {/* Cart Count Badge */}
            {cart.length > 0 && (
              <span className="absolute -top-3 -right-3 flex items-center justify-center w-6 h-6 text-xs font-bold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-black shadow-lg">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
