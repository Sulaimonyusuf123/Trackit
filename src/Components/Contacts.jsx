import React, { useState } from 'react';
import { Mail, Phone, Clock } from 'lucide-react';
import client from '../Components/Client.png';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
  };

  return (
    <section className="w-full py-8 md:py-16" style={{ background: '#091242' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-16">

          <div className="flex-1">
            <h2 className="text-white font-bold mb-3 md:mb-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center lg:text-left" style={{ fontFamily: 'Inter' }}>
              Get in touch with us
            </h2>
            <p className="text-gray-300 mb-8 md:mb-12 text-sm sm:text-base md:text-lg text-center lg:text-left" style={{ fontFamily: 'Inter' }}>
              Enter your tracking ID below to get real-time updates on your shipment.
            </p>


            <div className="space-y-6 md:space-y-8">

              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#1a2b5f' }}>
                  <Mail className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm md:text-base" style={{ fontFamily: 'Inter' }}>Email</p>
                  <p className="text-gray-300 text-sm md:text-base" style={{ fontFamily: 'Inter' }}>contact@trackit.com</p>
                </div>
              </div>


              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#1a2b5f' }}>
                  <Phone className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm md:text-base" style={{ fontFamily: 'Inter' }}>Call Us</p>
                  <p className="text-gray-300 text-sm md:text-base" style={{ fontFamily: 'Inter' }}>(00) 112 365 489</p>
                </div>
              </div>


              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#1a2b5f' }}>
                  <Clock className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm md:text-base" style={{ fontFamily: 'Inter' }}>Mon - Sat 9.00 - 18.00</p>
                  <p className="text-gray-300 text-sm md:text-base" style={{ fontFamily: 'Inter' }}>Sunday Closed</p>
                </div>
              </div>
            </div>
          </div>


          <div className="flex-1">
            <div className="space-y-4 md:space-y-6">

              <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name*"
                  value={formData.name}
                  onChange={handleChange}
                  className="flex-1 bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-gray-500 text-sm md:text-base"
                  style={{ fontFamily: 'Inter' }}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleChange}
                  className="flex-1 bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-gray-500 text-sm md:text-base"
                  style={{ fontFamily: 'Inter' }}
                />
              </div>


              <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number*"
                  value={formData.phone}
                  onChange={handleChange}
                  className="flex-1 bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-gray-500 text-sm md:text-base"
                  style={{ fontFamily: 'Inter' }}
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City*"
                  value={formData.city}
                  onChange={handleChange}
                  className="flex-1 bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-gray-500 text-sm md:text-base"
                  style={{ fontFamily: 'Inter' }}
                />
              </div>


              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-gray-500 resize-none text-sm md:text-base"
                style={{ fontFamily: 'Inter' }}
              />


              <button
                onClick={handleSubmit}
                className="w-full sm:w-auto bg-red-700 text-white px-6 md:px-8 py-3 rounded hover:bg-red-800 transition-colors font-medium text-sm md:text-base"
                style={{ fontFamily: 'Inter' }}
              >
                Submit Message
              </button>
            </div>
          </div>
        </div>


        <div className="mt-8 md:mt-16">
          <img src={client} alt="Client Services" className="w-full h-32 sm:h-40 md:h-48 object-cover rounded" />
        </div>
      </div>
    </section>
  );
};