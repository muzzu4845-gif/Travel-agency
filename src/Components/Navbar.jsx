import React, { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { FiUser } from "react-icons/fi";
import { Link } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-md text-white z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold">🌍</span>
          <div>
            <h1 className="text-xl font-bold">Tripzy</h1>
            <p className="text-sm text-gray-300 -mt-1">A Travel Agency</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 font-semibold">
          <li className="hover:text-blue-400 cursor-pointer">
             <Link to="/">Home</Link>
             {/* <span className="ml-1">▼</span> */}
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
          <Link to="/about">About Us</Link>
            {/* <span className="ml-1">▼</span> */}
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
           <Link to="/packages">Packages</Link>
            {/* <span className="ml-1">▼</span> */}
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            <Link to="/blog">Blog</Link>
             {/* <span className="ml-1">▼</span> */}
          </li>
          <li className="hover:text-blue-400 cursor-pointer"><Link to="/contact">Contact</Link></li>
        </ul>

        {/* Right Section */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-white text-black p-2 rounded-full">
              <FaPhoneAlt className="cursor-pointer" />
            </div>
            <div>
              <p className="text-xs text-gray-300">Call Us:</p>
              <p className="font-semibold">+123 5959 66</p>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-md hover:bg-white/30 transition cursor-pointer">
            <FiUser />
            Login
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <IoMdClose className="text-3xl" />
            ) : (
              <IoMdMenu className="text-3xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-black/80 backdrop-blur-md text-center py-6 space-y-4 font-semibold">
          <p className="cursor-pointer"> <Link to="/">Home</Link></p>
          <p className="cursor-pointer"><Link to="/about">About Us</Link></p>
          <p className="cursor-pointer"><Link to="/package">Packages</Link></p>
          <p className="cursor-pointer"> <Link to="/blog">Blog</Link></p>
          <p className="cursor-pointer"><Link to="/contact">Contact</Link></p>
          <button className="flex items-center justify-center gap-2 bg-white/20 px-4 py-2 rounded-md mx-auto hover:bg-white/30 transition">
            <FiUser />
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
