
import React from 'react';

const Opinion = ({ user, name, company, text }) => {
  return (
    <div className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto my-8 bg-[rgba(21,21,31,1)] rounded-2xl shadow-lg border border-gray-800 hover:shadow-xl transition-shadow duration-300 ease-in-out">

      <div className="px-6 py-5">
        <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
          {text || "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ex ipsa Lorem ipsum dolor sit, amet elit. Corrupti?"}
        </p>
      </div>

      <div className="flex items-center px-6 pb-5 border-t border-gray-700 pt-4">
        <img
          src={user}
          alt={name}
          className="w-10 h-10 rounded-full object-cover border border-gray-600"
        />
        <div className="ml-4">
          <p className="text-white font-medium text-sm sm:text-base">{name}</p>
          <p className="text-gray-400 text-xs sm:text-sm">{company}</p>
        </div>
      </div>
    </div>
  );
};

export default Opinion;
