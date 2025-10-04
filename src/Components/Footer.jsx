import React, { useState } from 'react';
import { Linkedin, Twitter, Facebook, Mail, Phone } from 'lucide-react';
import logo from '../Components/logo.png';
import footerBg from '../Components/footerBg.png';

export const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    console.log('Subscribe email:', email);
  };

  return (
    <footer className="w-full mt-2">

      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
        <img
          src={footerBg}
          alt="Footer background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center px-4">
          <h2 className="text-white font-bold text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl" style={{ fontFamily: 'Inter' }}>
            Let's Sail Together
          </h2>
        </div>
      </div>


      <div className="bg-gray-900 text-white py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">

            <div>
              <div className="flex items-center gap-2 mb-4 md:mb-6">
                <img src={logo} alt="TrackIt Logo" className="w-6 h-6 md:w-8 md:h-8" />
                <span className="text-xl md:text-2xl font-bold" style={{ fontFamily: 'Inter' }}>Trackit</span>
              </div>
              <p className="text-gray-400 mb-6 md:mb-8 text-sm md:text-base" style={{ fontFamily: 'Inter' }}>
                Enter your tracking ID below to get real-time updates on your shipment.
              </p>


              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-900 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-gray-400" style={{ fontFamily: 'Inter' }}>Email</p>
                    <p className="text-white text-sm md:text-base" style={{ fontFamily: 'Inter' }}>contact@trackit.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-900 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-gray-400" style={{ fontFamily: 'Inter' }}>Call Us</p>
                    <p className="text-white text-sm md:text-base" style={{ fontFamily: 'Inter' }}>(00) 112 365 489</p>
                  </div>
                </div>
              </div>
            </div>


            <div>
              <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'Inter' }}>Pages</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base" style={{ fontFamily: 'Inter' }}>
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base" style={{ fontFamily: 'Inter' }}>
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base" style={{ fontFamily: 'Inter' }}>
                    Contact
                  </a>
                </li>
              </ul>
            </div>


            <div className="md:col-span-2 lg:col-span-1">
              <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'Inter' }}>Subscribe</h3>
              <input
                type="email"
                placeholder="Email here*"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-gray-500 mb-4 md:mb-6 text-sm md:text-base"
                style={{ fontFamily: 'Inter' }}
              />


              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-4 md:mb-0">
                <button
                  onClick={handleSubscribe}
                  className="w-full sm:w-auto bg-red-700 text-white px-6 md:px-8 py-3 rounded hover:bg-red-800 transition-colors font-medium mb-4 sm:mb-0 text-sm md:text-base"
                  style={{ fontFamily: 'Inter' }}
                >
                  Send Now
                </button>


                <div className="flex gap-3 md:gap-4">
                  <a href="#linkedin" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#twitter" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#facebook" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};