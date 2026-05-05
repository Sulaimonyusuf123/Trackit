import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../Components/Logo.png';

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLink, setActiveLink] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const handleNavClick = (link) => {
    setActiveLink(link);
    setMobileMenuOpen(false);
  };

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Top Navbar - White with Logo and Search */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-12 py-3" style={{ minHeight: '50px' }}>
        <div className="flex items-center justify-between h-full">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-900 p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <img src={logo} alt="TrackIt Logo" className="w-6 h-6 md:w-8 md:h-8" />
            <span className="text-lg md:text-xl font-bold text-gray-900">TrackIt</span>
          </Link>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex items-center gap-4">
            <Search className="w-5 h-5 text-gray-600" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border border-gray-300 rounded px-4 py-2 w-72 outline-none text-sm text-gray-700 placeholder-gray-500 focus:border-gray-400"
            />
          </div>

          {/* Mobile Search Button */}
          <button
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            className="md:hidden text-gray-600 p-2"
            aria-label="Toggle search"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Search Bar */}
        {showMobileSearch && (
          <div className="md:hidden mt-3 pb-2">
            <div className="flex items-center gap-2 border border-gray-300 rounded px-3 py-2">
              <Search className="w-4 h-4 text-gray-600" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-sm text-gray-700 placeholder-gray-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Desktop Navigation - Red with Navigation Links */}
      <nav className="hidden md:block bg-red-700" style={{ height: '65px' }}>
        <div className="flex items-center justify-center h-full gap-8">
          <a
            href="#home"
            onClick={() => setActiveLink('home')}
            className={`text-white hover:text-gray-200 transition-colors text-sm font-medium pb-1 ${
              activeLink === 'home' ? 'border-b-2 border-white' : ''
            }`}
          >
            Home
          </a>
          <a
            href="#how-it-works"
            onClick={() => setActiveLink('how-it-works')}
            className={`text-white hover:text-gray-200 transition-colors text-sm font-medium pb-1 ${
              activeLink === 'how-it-works' ? 'border-b-2 border-white' : ''
            }`}
          >
            How it works
          </a>
          <a
            href="#about"
            onClick={() => setActiveLink('about')}
            className={`text-white hover:text-gray-200 transition-colors text-sm font-medium pb-1 ${
              activeLink === 'about' ? 'border-b-2 border-white' : ''
            }`}
          >
            About
          </a>
          <a
            href="#contact"
            onClick={() => setActiveLink('contact')}
            className={`text-white hover:text-gray-200 transition-colors text-sm font-medium pb-1 ${
              activeLink === 'contact' ? 'border-b-2 border-white' : ''
            }`}
          >
            Contact Us
          </a>
        </div>
      </nav>

      {/* Mobile Navigation Menu - Sidebar */}
      {mobileMenuOpen && (
        <>
          {/* Overlay */}
          <div 
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
          
          {/* Sidebar */}
          <nav className="md:hidden fixed top-0 left-0 w-64 bg-white shadow-lg z-50 rounded-r-lg" style={{ height: 'auto', maxHeight: '400px' }}>
            <div className="flex flex-col">
              {/* Sidebar Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="TrackIt Logo" className="w-6 h-6" />
                  <span className="text-lg font-bold text-gray-900">TrackIt</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-600 p-1"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col py-2">
                <a
                  href="#home"
                  onClick={() => handleNavClick('home')}
                  className={`text-gray-900 hover:bg-gray-100 transition-colors px-6 py-3 text-sm font-medium ${
                    activeLink === 'home' ? 'bg-gray-100 border-l-4 border-red-700' : ''
                  }`}
                >
                  Home
                </a>
                <a
                  href="#how-it-works"
                  onClick={() => handleNavClick('how-it-works')}
                  className={`text-gray-900 hover:bg-gray-100 transition-colors px-6 py-3 text-sm font-medium ${
                    activeLink === 'how-it-works' ? 'bg-gray-100 border-l-4 border-red-700' : ''
                  }`}
                >
                  How it works
                </a>
                <a
                  href="#about"
                  onClick={() => handleNavClick('about')}
                  className={`text-gray-900 hover:bg-gray-100 transition-colors px-6 py-3 text-sm font-medium ${
                    activeLink === 'about' ? 'bg-gray-100 border-l-4 border-red-700' : ''
                  }`}
                >
                  About
                </a>
                <a
                  href="#contact"
                  onClick={() => handleNavClick('contact')}
                  className={`text-gray-900 hover:bg-gray-100 transition-colors px-6 py-3 text-sm font-medium ${
                    activeLink === 'contact' ? 'bg-gray-100 border-l-4 border-red-700' : ''
                  }`}
                >
                  Contact Us
                </a>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
};