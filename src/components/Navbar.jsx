import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import {
  ShoppingCart,
  Heart,
  Menu,
  X,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePanel, setActivePanel] = useState('main');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const closeSidebar = () => {
    setIsOpen(false);
    setActivePanel('main');
  };

  return (
    <nav className="bg-black border-b border-gray-800 sticky top-0 z-50 font-jost">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex justify-between items-center h-16">
          {/* MOBILE MENU BUTTON */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(true)}
              className="text-white cursor-pointer hover:text-gray-400"
            >
              <Menu size={26} />
            </button>
          </div>

          {/* LOGO */}
          <Link
            to="/"
            onClick={closeSidebar}
            className="
              absolute left-1/2 -translate-x-1/2
              lg:static lg:translate-x-0
            "
          >
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex space-x-8 items-center">
            <Link className="text-white hover:text-gray-300" to="/">
              Home
            </Link>

            {/* MEN DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className="text-white hover:text-gray-300"
              >
                Men
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-44 bg-black border border-gray-800 rounded-md shadow-lg overflow-hidden"
                  >
                    <Link
                      className="block px-4 py-2 text-white hover:bg-gray-800"
                      to="/men/loafers"
                    >
                      Loafers
                    </Link>

                    <Link
                      className="block px-4 py-2 text-white hover:bg-gray-800"
                      to="/men/sneakers"
                    >
                      Sneakers
                    </Link>

                    <Link
                      className="block px-4 py-2 text-white hover:bg-gray-800"
                      to="/men/joggers"
                    >
                      Joggers
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.name}
                className="text-white hover:text-gray-300"
                to={link.path}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* RIGHT ICONS */}
          <div className="flex space-x-4">
            <Heart className="text-white hover:text-yellow-300 cursor-pointer" />
            <ShoppingCart className="text-white hover:text-yellow-300 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* OVERLAY */}
            <motion.div
              className="fixed inset-0 bg-black/70 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
            />

            {/* SIDEBAR */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 left-0 w-72 h-full bg-black z-50 shadow-2xl overflow-hidden"
            >
              <div className="relative w-full h-full text-white">
                {/* MAIN PANEL */}
                <motion.div
                  animate={{ x: activePanel === 'main' ? 0 : '-100%' }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-0 left-0 w-full h-full p-6 bg-black"
                >
                  <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
                    <h2 className="text-xl font-semibold">Menu</h2>

                    <X
                      className="cursor-pointer hover:text-red-400"
                      onClick={closeSidebar}
                    />
                  </div>

                  <div className="space-y-4">
                    <Link
                      className="block hover:text-gray-400 border-b border-gray-700 pb-2"
                      to="/"
                      onClick={closeSidebar}
                    >
                      Home
                    </Link>

                    <button
                      onClick={() => setActivePanel('men')}
                      className="flex justify-between items-center w-full hover:text-gray-400 border-b border-gray-700 pb-2"
                    >
                      <span>Men</span>
                      <ChevronRight size={18} />
                    </button>

                    <Link
                      className="block hover:text-gray-400 border-b border-gray-700 pb-2"
                      to="/about"
                      onClick={closeSidebar}
                    >
                      About
                    </Link>

                    <Link
                      className="block hover:text-gray-400 border-b border-gray-700 pb-2"
                      to="/contact"
                      onClick={closeSidebar}
                    >
                      Contact
                    </Link>
                  </div>
                </motion.div>

                {/* MEN PANEL */}
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: activePanel === 'men' ? 0 : '100%' }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-0 left-0 w-full h-full p-6 bg-black"
                >
                  <div className="flex items-center gap-3 mb-8 border-b border-gray-800 pb-4">
                    <ArrowLeft
                      className="cursor-pointer hover:text-gray-400"
                      onClick={() => setActivePanel('main')}
                    />

                    <h2 className="text-lg font-semibold">Men</h2>
                  </div>

                  <div className="space-y-5">
                    <Link
                      className="flex items-center gap-3 hover:text-gray-400 border-b border-gray-700 pb-2"
                      to="/men/loafers"
                      onClick={closeSidebar}
                    >
                      Loafers
                    </Link>

                    <Link
                      className="flex items-center gap-3 hover:text-gray-400 border-b border-gray-700 pb-2"
                      to="/men/sneakers"
                      onClick={closeSidebar}
                    >
                      Sneakers
                    </Link>

                    <Link
                      className="flex items-center gap-3 hover:text-gray-400 border-b border-gray-700 pb-2"
                      to="/men/joggers"
                      onClick={closeSidebar}
                    >
                      Joggers
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;