

import React from 'react';

const Hero = () => {
  return (
    <section className="w-full flex justify-center items-center py-12 bg-gray-950 text-white">
      <div className="container mx-auto px-4 text-center">

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
          VirtualR build tools{' '}
          <span className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
            for Developers
          </span>
        </h1>

        <p className="text-sm md:text-base text-stone-400 max-w-2xl mx-auto mb-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates, necessitatibus.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button className="px-5 py-2 rounded-md bg-gradient-to-r from-orange-400 to-orange-600 font-medium shadow-md hover:opacity-90 transition duration-300">
            Get Started
          </button>
          <button className="px-5 py-2 rounded-md border border-gray-500 hover:border-orange-500 transition duration-300">
            Documentation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
