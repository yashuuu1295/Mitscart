import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productThunk";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Hero from "../components/Hersection";

const Product = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="bg-black min-h-screen text-white">
      <Hero />

      {/* Products Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20">
        {/* Section Heading */}
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            Featured{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Products
            </span>
          </h1>

          <span className="text-sm text-gray-400">
            {items.length} Premium Items
          </span>
        </div>

        {/* Loader */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {Array(8)
              .fill(0)
              .map((_, i) => (
                <Loader key={i} />
              ))}
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Product;
