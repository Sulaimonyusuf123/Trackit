import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import bg1 from "../Components/Photo.png";

export const HeroSection = () => {
  const [trackingNumber, setTrackingNumber] = useState('');

  const navigate = useNavigate();

  const handleTrackNow = () => {
    navigate('/tracking');
  };

  return (
    <div
      className="relative w-full h-[500px] sm:h-[600px] md:h-[700px] lg:h-[765px] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bg1})`
      }}
    >

      <div className="absolute inset-0 bg-black bg-opacity-30 md:bg-opacity-20"></div>


      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 w-full">
          <div className="max-w-2xl">
            <p className="text-white text-xs sm:text-sm font-medium mb-3 md:mb-4 tracking-wide">
              Logistics & Package Tracking Solutions
            </p>


            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 md:mb-6">
              Track Package, Anytime, Anywhere
            </h1>


            <p className="text-white text-sm sm:text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
              Enter your tracking ID below to get real-time updates on your shipment.
            </p>


            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <input
                type="text"
                placeholder="Enter Tracking Number"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="flex-1 px-4 sm:px-6 py-3 rounded text-gray-700 outline-none focus:ring-2 focus:ring-red-500 text-sm sm:text-base"
              />
              <button
                onClick={handleTrackNow}
                className="bg-red-600 hover:bg-red-700 text-white px-6 sm:px-8 py-3 rounded font-semibold transition-colors text-sm sm:text-base whitespace-nowrap"
              >
                Track Now
              </button>
            </div>


            <div className="flex flex-col gap-2 text-white text-xs sm:text-sm">
              <a href="#tracking-format" className="hover:underline">
                What does my tracking number look like?
              </a>
              <a href="#find-tracking" className="hover:underline">
                Where can I find my tracking number?
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};