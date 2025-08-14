"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import Link from "next/link"; // Import Next.js Link
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Menu } from "lucide-react";
import { ChevronDown } from "lucide-react";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  let timeoutId = null;

  //Handle hover delay to prevent flickering
  const handleMouseEnter = () => {
    clearTimeout(timeoutId);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutId = setTimeout(() => {
      setDropdownOpen(false);
    }, 200);
  };

  return (
    <nav className="text-[#110629] p-1 mb-4 lg:px-0 px-5 mt-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/">
          <Image width={150} height={100} src="/assets/images/logo.png" alt="Logo" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 font-semibold text-md text-[#110629]">
          

          {/* Hover Dropdown */}
          <li
            className="relative group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* <button className="flex items-center space-x-1">
              <span>Franchise Opportunities</span>
              <motion.div
                animate={{ rotate: dropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </button> */}

  

            {dropdownOpen && (
              <motion.ul
                ref={dropdownRef}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="absolute left-0 mt-2 w-48 bg-white text-black rounded-lg shadow-lg text-sm"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {[
                  { name: "CADD Centre", path: "/caddcentre/" },
                  { name: "Livewire", path: "/livewire/" },
                  { name: "Dreamzone", path: "/dreamzone/" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      className="block px-4 py-2 hover:bg-[#38279e] hover:text-white"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </motion.ul>
            )}
          </li>


          {[
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions/" },
            { name: "Services", path: "/services/" },
            { name: "Industries", path: "/industries/" },
            { name: "Support", path: "/support/" },
            { name: "About us", path: "/about/" },
            { name: "Contact us", path: "/contactus/" },
          ].map((item) => (
            <li key={item.name} className="relative group">
              {/* Link Wrapper for Animation */}
              <motion.div className="relative">
                <Link href={item.path} className="px-2 py-1 relative z-10 hover:bg-[#2c3e50] hover:text-white py-2 rounded-lg px-4">
                  {item.name}
                </Link>
                {/* Smooth Underline Effect */}
              </motion.div>
            </li>
          ))}


        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden rounded-lg absolute w-[96%]"
        >
          <ul className="space-y-4 relative bg-white px-10 mt-5 py-2 ml-[-34px]">
            {[
              { name: "Home", path: "/" },
              { name: "Solutions", path: "/aboutus/" },
              { name: "Services", path: "/franchise-podcast/" },
              { name: "Industries", path: "/franchise-podcast/" },
              { name: "Support", path: "/franchise-podcast/" },
              { name: "About us", path: "/franchise-podcast/" },
              { name: "Contact us", path: "/contactus/" },
              ].map((item) => (
              <li key={item.name} className="relative group">
                <Link href={item.path} className="block">
                  {item.name}
                </Link>
                {/* Underline Effect for Mobile Menu */}
                <motion.div
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-pink-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </li>
            ))}

            {/* Mobile Dropdown (Click to Toggle) */}
            <li>
              {/* <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-1"
              >
                <span>Franchise Opportunities</span>
                <motion.div
                  animate={{ rotate: dropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} />
                </motion.div>
              </button> */}

              {dropdownOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="mt-2 rounded-lg p-2"
                >
                  {[
                    { name: "CADD Centre", path: "/caddcentre/" },
                    { name: "Livewire", path: "/livewire/" },
                    { name: "Dreamzone", path: "/dreamzone/" },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.path}
                        className="block px-4 py-2 hover:bg-blue-900"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </li>
          </ul>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
