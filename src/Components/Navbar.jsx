


import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [toggleNav, setToggleNav] = useState(false);

  const navLinks = ["Features", "Workflow", "Pricing", "Testimonials"];

  return (
    <nav className="bg-gray-950 text-white w-full shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">

        <div className="flex items-center gap-2">
          <img
            src="https://github.com/kushald/virtualr/blob/main/src/assets/logo.png?raw=true"
            alt="Logo"
            className="w-10"
          />
          <h1 className="text-xl font-semibold">Virtual</h1>
        </div>


        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link} className="hover:text-orange-500 cursor-pointer transition">
              {link}
            </li>
          ))}
          <button className="px-4 py-1 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 font-medium">
            Sign In
          </button>
          <button className="px-4 py-1 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 font-medium">
            Create an Account
          </button>
        </ul>

     
        <div className="md:hidden" onClick={() => setToggleNav(!toggleNav)}>
          {toggleNav ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {toggleNav && (
        <div className="bg-gray-900 md:hidden px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <div key={link} className="hover:text-orange-500 cursor-pointer transition">
              {link}
            </div>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 font-medium">
              Sign In
            </button>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 font-medium">
              Create an Account
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;