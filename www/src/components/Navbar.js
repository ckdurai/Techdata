"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link"; // Import Next.js Link
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  //const [dropdownOpen, setDropdownOpen] = useState(false);
  //const dropdownRef = useRef(null);
  //let timeoutId = null;

  // Handle hover delay to prevent flickering
  // const handleMouseEnter = () => {
  //   clearTimeout(timeoutId);
  //   setDropdownOpen(true);
  // };

  // const handleMouseLeave = () => {
  //   timeoutId = setTimeout(() => {
  //     setDropdownOpen(false);
  //   }, 200);
  // };

  return (
    <nav className="text-gray-700 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/">
          <Image width={150} height={100} src="/assets/fg-logo.png" alt="Logo" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {[
            { name: "Home", path: "/" },
            { name: "About us", path: "/about" },
            { name: "Franchise Opportunities", path: "/about" },
            { name: "For Franchise Partners", path: "/about" },
            { name: "Resources", path: "/about" },
            { name: "Testimonials", path: "/about" },
            { name: "Contact us", path: "/contact" },
          ].map((item) => (
            <li key={item.name} className="relative group">
              {/* Link Wrapper for Animation */}
              <motion.div className="relative">
                <Link href={item.path} className="px-2 py-1 relative z-10">
                  {item.name}
                </Link>
                {/* Smooth Underline Effect */}
                <motion.div
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </motion.div>
            </li>
          ))}

          {/* Hover Dropdown */}
          {/* <li
            className="relative group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-1">
              <span>Services</span>
              <motion.div
                animate={{ rotate: dropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </button>

            <motion.div
              className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
            />

            {dropdownOpen && (
              <motion.ul
                ref={dropdownRef}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="absolute left-0 mt-2 w-48 bg-white text-black rounded-lg shadow-lg"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {[
                  { name: "Web Development", path: "/services/web-development" },
                  { name: "SEO Optimization", path: "/services/seo" },
                  { name: "Marketing", path: "/services/marketing" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      className="block px-4 py-2 hover:bg-gray-200"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </motion.ul>
            )}
          </li> */}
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
          className="md:hidden mt-2 p-4 rounded-lg"
        >
          <ul className="space-y-4">
            {[
              { name: "Home", path: "/" },
              { name: "About us", path: "/about" },
              { name: "Franchise Opportunities", path: "/about" },
              { name: "For Franchise Partners", path: "/about" },
              { name: "Resources", path: "/about" },
              { name: "Testimonials", path: "/about" },
              { name: "Contact us", path: "/contact" },
            ].map((item) => (
              <li key={item.name} className="relative group">
                <Link href={item.path} className="block">
                  {item.name}
                </Link>
                {/* Underline Effect for Mobile Menu */}
                <motion.div
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </li>
            ))}

            {/* Mobile Dropdown (Click to Toggle) */}
            {/* <li>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-1"
              >
                <span>Services</span>
                <motion.div
                  animate={{ rotate: dropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} />
                </motion.div>
              </button>

              {dropdownOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="mt-2 rounded-lg p-2"
                >
                  {[
                    { name: "Web Development", path: "/services/web-development" },
                    { name: "SEO Optimization", path: "/services/seo" },
                    { name: "Marketing", path: "/services/marketing" },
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
            </li> */}
          </ul>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
