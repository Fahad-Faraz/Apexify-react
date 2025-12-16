import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="text-white bg-[#031926] py-10">
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto px-4 md:px-8 gap-6 md:gap-4">

        
        <motion.div 
          className="bg-gradient-to-br from-purple-500 to-purple-300 md:w-2/4 p-8 md:p-12 flex flex-col justify-between rounded-md"
          whileHover={{ scale: 1.03, y: -5 }}
          transition={{ type: "spring", stiffness: 120 }}
        >
          <div>
            <div className="flex items-center gap-4 mb-6">
              <img src="/white.webp" alt="logo" className="w-40 md:w-50" />
            </div>
            <p className="text-gray-100 leading-relaxed mb-8 text-base md:text-lg max-w-md">
              Are off under folly death writter transforming cold regular. Almost do am or limits of hearts.
            </p>
          </div>
          <div className="flex gap-4 md:gap-6">
            <a href="#" className="bg-purple-600 p-3 md:p-4 rounded-full hover:bg-purple-700 transition">
              <FaFacebookF size={20} md={22} />
            </a>
            <a href="#" className="bg-purple-600 p-3 md:p-4 rounded-full hover:bg-purple-700 transition">
              <FaTwitter size={20} md={22} />
            </a>
            <a href="#" className="bg-purple-600 p-3 md:p-4 rounded-full hover:bg-purple-700 transition">
              <FaLinkedinIn size={20} md={22} />
            </a>
          </div>
        </motion.div>

        
        <div className="md:w-1/3 p-6 md:p-10 flex flex-col">
          <h3 className="text-xl md:text-2xl font-semibold mb-4">Company</h3>
          <ul className="space-y-2 md:space-y-3 text-gray-300">
            <li><Link to="/" className="hover:text-white text-base md:text-xl transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-white text-base md:text-xl transition">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white text-base md:text-xl transition">Services</Link></li>
            <li><Link to="/projects" className="hover:text-white text-base md:text-xl transition">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-white text-base md:text-xl transition">Contact Us</Link></li>
          </ul>
        </div>

        
        <motion.div 
          className="md:w-1/2 p-6 md:p-10 flex flex-col"
          whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.3)" }}
          transition={{ type: "spring", stiffness: 120 }}
        >
          <h3 className="text-xl md:text-2xl font-semibold mb-4">Contact Info</h3>

          <p className="text-gray-400 font-semibold text-base md:text-lg">ADDRESS:</p>
          <p className="text-gray-200 mb-3 md:mb-4 text-base md:text-lg">Coming Soon</p>

          <p className="text-gray-400 font-semibold text-base md:text-lg">EMAIL:</p>
          <p className="text-gray-200 mb-3 md:mb-4 text-base md:text-lg">info@apexifytechnologies.com</p>

          <p className="text-gray-400 font-semibold text-base md:text-lg">PHONE:</p>
          <p className="text-gray-200 text-base md:text-lg">+1 (682) 600-4502</p>
        </motion.div>

      </div>

      
      <div className="text-gray-400 text-center py-4 text-sm mt-6 md:mt-4">
        Copyright 2025 Apexify. All Rights Reserved.
      </div>
    </footer>
  );
}
