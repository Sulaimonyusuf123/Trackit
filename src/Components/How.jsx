import React from 'react';
import { useNavigate } from 'react-router-dom';
import how1 from '../Components/how1.png';
import how2 from '../Components/how2.png';
import how3 from '../Components/how3.png';
import how4 from '../Components/how4.png';
import how5 from '../Components/how5.png';

export const How = () => {
  const navigate = useNavigate();

  const handleTrackNow = () => {
    navigate('/tracking');
  };

  return (
    <section className="w-full">

      <div className="bg-white py-8 md:py-12">
        <h2 className="text-center font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl px-4" style={{ fontFamily: 'Inter' }}>
          How it works
        </h2>
      </div>


      <div className="py-8 md:py-16" style={{ background: '#F4F4F4' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">

            <div className="flex-1 w-full relative order-first lg:order-last">
              <div className="relative w-full h-64 sm:h-80 md:h-96">

                <img
                  src={how4}
                  alt="World Map"
                  className="absolute inset-0 w-full h-full object-contain"
                />


                <img
                  src={how5}
                  alt="Person tracking order"
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 object-contain"
                />
              </div>
            </div>


            <div className="flex-1 w-full space-y-8 md:space-y-12">

              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <img src={how1} alt="Enter Tracking ID" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
                </div>
                <div>
                  <h3 className="mb-1 md:mb-2 font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl" style={{ fontFamily: 'Inter' }}>
                    Enter Your Tracking ID
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Type in your order's tracking number into the search bar.
                  </p>
                </div>
              </div>


              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <img src={how2} alt="View Real-Time Updates" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
                </div>
                <div>
                  <h3 className="mb-1 md:mb-2 font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl" style={{ fontFamily: 'Inter' }}>
                    View Real-Time Updates
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Instantly see your order's current status and location.
                  </p>
                </div>
              </div>


              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <img src={how3} alt="Get Delivery Notifications" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
                </div>
                <div>
                  <h3 className="mb-1 md:mb-2 font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl" style={{ fontFamily: 'Inter' }}>
                    Get Delivery Notifications
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Stay informed with the latest progress until your order arrives.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-8 md:mt-12">
            <button
              onClick={handleTrackNow}
              className="bg-red-700 text-white px-6 sm:px-8 py-3 rounded hover:bg-red-800 transition-colors font-medium text-sm sm:text-base"
            >
              Track Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};