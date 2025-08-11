

import React from 'react';
import Cards from './Cards';

const Pricing = () => {
  return (
    <section className="py-12 w-full bg-[rgba(21,21,31,1)]">

      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
          Pricing
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 justify-center items-center px-6">
        <Cards time="Free" price="0" />
        <Cards time="Pro" price="$399" />
        <Cards time="Enterprise" price="$599" />
      </div>
    </section>
  );
};

export default Pricing;
