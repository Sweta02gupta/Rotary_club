import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'; // Import the logout icon from Heroicons
import Logo from "../../../public/logo.svg";

const MainLayout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const menuItems = [
    { key: '#home', label: 'Home' },
    { key: '#events', label: 'Events' },
    { key: '#about', label: 'About Us' },
    { key: '#contact', label: 'Contact Us' },
    { key: '#donation', label: 'Donation' },
  ];

  const externalPages = [
    { key: '/registration', label: 'RRR Registration' },
    { key: '/sponsors', label: 'Sponsors' },
  ];

  // Handle navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                className={`text-xl font-bold ${isScrolled ? 'text-blue-600' : 'text-blue-500'}`}
              >
                <img src={Logo} alt="Logo" className="h-[40px] " />
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex lg:items-center lg:space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.key}
                  href={item.key}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-gray-700 hover:text-blue-500'
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              {externalPages.map((item) => (
                <Link
                  key={item.key}
                  to={item.key}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${location.pathname === item.key ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                    }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Logout Button */}
              <button
                onClick={() => alert('Logging out...')} // Replace with your logout logic
                className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5 mr-1" />
                Logout
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50"
              >
                <span className="sr-only">Open main menu</span>
                {!isOpen ? (
                  <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden ${isOpen ? 'block' : 'hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white shadow-lg">
            {menuItems.map((item) => (
              <a
                key={item.key}
                href={item.key}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50"
              >
                {item.label}
              </a>
            ))}
            {externalPages.map((item) => (
              <Link
                key={item.key}
                to={item.key}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50"
              >
                {item.label}
              </Link>
            ))}
            {/* Mobile Logout Button */}
            <button
              onClick={() => alert('Logging out...')} // Replace with your logout logic
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-red-50"
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5 inline-block mr-1" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;

