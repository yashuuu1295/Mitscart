import React from "react";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      
      {/* Gradient Blobs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-purple-600/40 rounded-full blur-[200px]" />
      <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] bg-pink-600/40 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block mb-6 px-5 py-2 text-sm tracking-wide rounded-full bg-white/10 backdrop-blur-md">
            🚀 Future of Online Shopping
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Experience Shopping <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Beyond Imagination
            </span>
          </h1>

          <p className="mt-6 text-gray-300 max-w-xl text-lg">
            A premium marketplace crafted with precision, motion and emotion.
            This is not ecommerce — this is an experience.
          </p>

          <div className="mt-10 flex gap-6">
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-black font-semibold hover:scale-105 transition">
              Explore Collection
            </button>

            <button className="px-8 py-4 rounded-xl border border-white/20 backdrop-blur-md hover:bg-white/10 transition">
              Watch Experience
            </button>
          </div>
        </div>

        {/* RIGHT VISUALS */}
        <div className="relative h-[520px]">

          {/* Card 1 */}
          <div className="absolute top-0 left-20 w-64 p-4 rounded-2xl bg-white/10 backdrop-blur-xl shadow-2xl rotate-[-8deg] hover:rotate-0 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              alt="Product"
              className="rounded-xl"
            />
            <h3 className="mt-4 font-semibold">Smart Watch</h3>
            <p className="text-sm text-gray-400">Luxury Edition</p>
          </div>

          {/* Card 2 */}
          <div className="absolute bottom-10 right-10 w-72 p-4 rounded-2xl bg-white/10 backdrop-blur-xl shadow-2xl rotate-[6deg] hover:rotate-0 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              alt="Product"
              className="rounded-xl"
            />
            <h3 className="mt-4 font-semibold">Premium Sneakers</h3>
            <p className="text-sm text-gray-400">Limited Drop</p>
          </div>

          {/* Floating Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-black font-bold shadow-xl animate-pulse">
            #MITKart
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
