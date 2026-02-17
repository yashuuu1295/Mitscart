import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="group relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      
      {/* Gradient Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-purple-500/20 to-pink-500/20" />

      {/* Image */}
      <div className="relative p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="rounded-2xl h-48 w-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="relative px-5 pb-6">
        <h2 className="font-semibold text-lg truncate">
          {product.title}
        </h2>

        <p className="mt-2 text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          ${product.price}
        </p>

        <Link
          to={`/product/${product.id}`}
          className="mt-5 inline-flex items-center justify-center w-full py-3 rounded-xl font-semibold text-black bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-[1.03] transition"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
