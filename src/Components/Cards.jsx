






import React from 'react';
import check from '../assets/check.png';

const Cards = ({ time, price }) => {
  const features = [
    'Private Sharing',
    '5GB Storage',
    'Web Analytics',
    'Private Mode',
  ];

  return (
    <div className="bg-gray-950 border border-gray-800 rounded-2xl shadow-lg transition-transform transform hover:scale-105 hover:shadow-red-500/20 text-white w-11/12 sm:w-8/12 md:w-6/12 lg:w-4/12 mx-auto my-9 p-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-4">{time}</h2>

  
      <div className="text-center mb-6">
        <span className="text-5xl font-bold">{price}</span>
        <span className="text-lg text-gray-400">/Month</span>
      </div>


      <div className="space-y-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center px-4">
            <img src={check} alt="check" className="w-5 h-5" />
            <p className="ml-4 text-md font-medium">{feature}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button className="relative py-2 px-10 rounded-md text-lg font-semibold border border-transparent bg-gradient-to-r from-red-600 to-orange-500 text-white hover:opacity-90 transition duration-300">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default Cards;
