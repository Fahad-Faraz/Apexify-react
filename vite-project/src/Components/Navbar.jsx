import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoSrc = isHome && !isScrolled ? "/white.webp" : "/black.webp";

  const navLinks = [
    ["Home", "/"],
    ["About Us", "/aboutUs"],
    ["Services", "/services"],
    ["Projects", "/projects"],
    ["Contact Us", "/contactUs"],
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${isHome && !isScrolled ? "bg-transparent" : "bg-white shadow-md"}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative">
        
        {/* Logo */}
        <Link to="/" className="flex items-center z-20">
          <img src={logoSrc} alt="Logo" className="w-50 h-auto" /> 
        </Link>

          
          <ul className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 gap-10 items-center ml-16">
         {navLinks.map(([name, path]) => (
         <li key={name}>
        <Link
        to={path}
           className={`transition duration-300
          ${isHome && !isScrolled ? "text-white" : "text-black"} 
          hover:text-blue-600
          text-sm sm:text-base md:text-lg lg:text-xl
        `}
      >
         {name}
        </Link>
       </li>
         ))}
       </ul>


        
        <button
          className="lg:hidden ml-auto z-20 text-3xl"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={`${isHome && !isScrolled ? "text-white" : "text-black"}`}>
            ☰
          </span>
        </button>
      </div>

      
      {mobileOpen && (
        <div className="lg:hidden bg-white shadow-md px-6 py-4">
          <ul className="flex flex-col gap-4 text-base sm:text-lg">
            {navLinks.map(([name, path]) => (
              <li key={name}>
                <Link
                  to={path}
                  className="text-black hover:text-blue-600 block"
                  onClick={() => setMobileOpen(false)}
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
