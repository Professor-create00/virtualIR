

import React from 'react';

const Feature = ({ img, title }) => {
  return (
    <div className="feature w-full flex items-start bg-gray-900 rounded-xl p-4 hover:bg-gray-800 transition-colors duration-300">
 
      <div className="w-1/4 flex justify-center items-center">
        <img src={img} className="w-10 h-10 object-contain" alt={title} />
      </div>

   
      <div className="flex-1">
        <h2 className="text-white text-lg font-semibold mb-1">{title}</h2>
        <p className="text-stone-400 text-sm leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, minus.
        </p>
      </div>
    </div>
  );
};

export default Feature;
