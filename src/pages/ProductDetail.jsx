import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addToCart } from "../features/cart/cartSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    state.products.items.find((p) => p.id === Number(id))
  );

  if (!product) return null;

  return (
    <div className="bg-black min-h-screen text-white px-6 py-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

        {/* IMAGE SECTION */}
        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex items-center justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="rounded-2xl max-h-[420px] object-contain hover:scale-105 transition duration-500"
          />

          {/* Availability Badge */}
          <span className="absolute top-6 left-6 px-4 py-2 text-sm rounded-full bg-green-500 text-black font-semibold">
            {product.availabilityStatus}
          </span>
        </div>

        {/* DETAILS SECTION */}
        <div>
          {/* Category & Brand */}
          <p className="text-sm uppercase tracking-widest text-gray-400">
            {product.category} • {product.brand}
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
            {product.title}
          </h1>

          <p className="text-gray-300 mt-6 leading-relaxed">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-4 mt-6">
            <div className="flex gap-1 text-yellow-400">
              {"★".repeat(Math.round(product.rating))}
              {"☆".repeat(5 - Math.round(product.rating))}
            </div>
            <span className="text-gray-400 text-sm">
              {product.rating} rating
            </span>
          </div>

          {/* Price */}
          <div className="mt-8 flex items-center gap-4">
            <p className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              ${product.price}
            </p>
            <span className="text-sm text-green-400">
              {product.discountPercentage}% OFF
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex gap-6">
            <button
              onClick={() => dispatch(addToCart(product))}
              className="px-8 py-4 rounded-xl font-semibold text-black bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition"
            >
              Add to Cart
            </button>

            <button className="px-8 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition">
              Buy Now
            </button>
          </div>

          {/* EXTRA INFO */}
          <div className="grid grid-cols-2 gap-6 mt-12 text-sm text-gray-300">
            <div>
              <p className="font-semibold text-white">Shipping</p>
              <p>{product.shippingInformation}</p>
            </div>
            <div>
              <p className="font-semibold text-white">Warranty</p>
              <p>{product.warrantyInformation}</p>
            </div>
            <div>
              <p className="font-semibold text-white">Stock</p>
              <p>{product.stock} units available</p>
            </div>
            <div>
              <p className="font-semibold text-white">Return Policy</p>
              <p>{product.returnPolicy}</p>
            </div>
          </div>
        </div>
      </div>

      {/* SPECIFICATIONS */}
      <div className="max-w-7xl mx-auto mt-20">
        <h2 className="text-3xl font-bold mb-6">Specifications</h2>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 grid md:grid-cols-3 gap-6 text-gray-300">
          <p><span className="text-white font-semibold">SKU:</span> {product.sku}</p>
          <p><span className="text-white font-semibold">Weight:</span> {product.weight}g</p>
          <p>
            <span className="text-white font-semibold">Dimensions:</span>{" "}
            {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth}
          </p>
          <p><span className="text-white font-semibold">Min Order:</span> {product.minimumOrderQuantity}</p>
          <p><span className="text-white font-semibold">Barcode:</span> {product.meta.barcode}</p>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="max-w-7xl mx-auto mt-20">
        <h2 className="text-3xl font-bold mb-6">Customer Reviews</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {product.reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
            >
              <div className="text-yellow-400 mb-2">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>
              <p className="text-gray-300">"{review.comment}"</p>
              <p className="mt-4 text-sm text-gray-400">
                — {review.reviewerName}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
