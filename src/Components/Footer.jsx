import React from "react";
import { FaInstagram, FaLinkedin, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 py-10 px-6">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Logo + Contact */}
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <span>🌍</span>
            <span>Tripzy</span>
          </h2>
          <p className="mt-4 italic text-sm text-left">Need any help?</p>
          <p className="text-white font-bold mt-1 text-left">
            Call Us: <span className="text-yellow-400">(769)5901 670</span>
          </p>
          <p className="mt-3 text-left">Love Street, Muscat, Oman</p>
          <p className="text-left">exaample@tour.com</p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4 text-white text-xl">
            <a
              href="https://x.com/MuzammilMu77692"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 hover:bg-sky-500 transition transform hover:scale-110"
            >
              <FaFacebook />
            </a>

            <a
              href="https://www.linkedin.com/in/muzamil-ahmed-9907372a4/"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700 hover:bg-blue-800 transition transform hover:scale-110"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.instagram.com/____muzu___/"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-yellow-400 hover:scale-110 transition transform"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Company Links */}
        <div className="flex flex-col text-left">
          <h3 className="text-white font-semibold italic mb-3">Company</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-400">About Us</a></li>
            <li><a href="#" className="hover:text-yellow-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-yellow-400">Travel Guides</a></li>
            <li><a href="#" className="hover:text-yellow-400">Data Policy</a></li>
          </ul>
        </div>

        {/* Destinations */}
        <div className="flex flex-col text-left">
          <h3 className="text-white font-semibold italic mb-3">Top Destination</h3>
          <ul className="space-y-2 grid grid-cols-2">
            <li><a href="#" className="hover:text-yellow-400">Ooty</a></li>
            <li><a href="#" className="hover:text-yellow-400">Tokyo</a></li>
            <li><a href="#" className="hover:text-yellow-400">Yelagiri</a></li>
            <li><a href="#" className="hover:text-yellow-400">Sydney</a></li>
            <li><a href="#" className="hover:text-yellow-400">Valparai</a></li>
            <li><a href="#" className="hover:text-yellow-400">Melbourne</a></li>
            <li><a href="#" className="hover:text-yellow-400">Dubai</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold italic mb-3">
            Sign up Newsletter
          </h3>
          <form className="flex flex-col space-y-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-2 rounded-md text-white border border-gray-300 bg-transparent focus:border-yellow-400 focus:ring-2 focus:ring-yellow-300 outline-none"
            />
            <button className="bg-yellow-400 text-black font-semibold py-2 rounded-md hover:bg-yellow-500">
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="text-center text-gray-400 text-sm mt-10 border-t border-gray-700 pt-4">
        © 2025 Tripzy. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
