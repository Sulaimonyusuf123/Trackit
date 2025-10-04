import React, { useState } from 'react';

export const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Kathleen Smith',
      company: 'Fuel Company',
      image: 'https://i.pravatar.cc/150?img=1',
      text: '"I was worried about my package, but TrackIt gave me real-time updates and accurate delivery dates. The site is simple, fast, and stress-free."',
      bgColor: '#F4F4F4',
      textColor: 'text-gray-700',
      nameColor: 'text-gray-900',
      companyColor: 'text-gray-600',
      quoteColor: 'bg-yellow-400',
      quoteMark: 'text-gray-800',
      stars: 5
    },
    {
      name: 'John Martin',
      company: 'Restoration Company',
      image: 'https://i.pravatar.cc/150?img=2',
      text: '"I love how clean and easy TrackIt is to use. No ads, no confusion—just straight tracking. It\'s my go-to whenever I need to follow up on my orders."',
      bgColor: '#B40303',
      textColor: 'text-white',
      nameColor: 'text-white',
      companyColor: 'text-red-100',
      quoteColor: 'bg-white',
      quoteMark: 'text-red-700',
      stars: 5
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full py-8 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-12">

        <div className="mb-8 md:mb-12">

          <h2 className="md:hidden font-bold text-2xl sm:text-3xl text-center" style={{ fontFamily: 'Inter' }}>
            What Our Customer Say
          </h2>


          <div className="hidden md:flex justify-between items-center">
            <h2 className="font-bold text-4xl lg:text-5xl" style={{ fontFamily: 'Inter' }}>
              What Our Customer Say
            </h2>


            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center hover:bg-yellow-500 transition-colors"
                aria-label="Previous testimonial"
              >
                <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-red-700 flex items-center justify-center hover:bg-red-800 transition-colors"
                aria-label="Next testimonial"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>


        <div className="relative">

          <div className="md:hidden">
            <div
              className="rounded-lg p-6 sm:p-8 w-full"
              style={{
                backgroundColor: testimonials[currentIndex].bgColor
              }}
            >

              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover flex-shrink-0"
                  />
                  <div>
                    <h3 className={`font-semibold text-lg sm:text-xl ${testimonials[currentIndex].nameColor}`} style={{ fontFamily: 'Inter' }}>
                      {testimonials[currentIndex].name}
                    </h3>
                    <p className={`text-sm sm:text-base ${testimonials[currentIndex].companyColor}`} style={{ fontFamily: 'Inter' }}>
                      {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>


                <div
                  className={`${testimonials[currentIndex].quoteColor} w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center flex-shrink-0`}
                >
                  <span className={`text-3xl sm:text-4xl font-bold ${testimonials[currentIndex].quoteMark} leading-none`}>
                    "
                  </span>
                </div>
              </div>


              <p className={`${testimonials[currentIndex].textColor} mb-6 leading-relaxed italic text-sm sm:text-base`} style={{ fontFamily: 'Inter' }}>
                {testimonials[currentIndex].text}
              </p>


              <div className="flex gap-1 sm:gap-2">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 sm:w-7 sm:h-7 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
            </div>


            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${index === currentIndex ? 'bg-red-700' : 'bg-gray-300'
                    }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>


          <div className="hidden md:flex gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-lg p-8 flex-1"
                style={{
                  backgroundColor: testimonial.bgColor
                }}
              >

                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div>
                      <h3 className={`font-semibold text-xl ${testimonial.nameColor}`} style={{ fontFamily: 'Inter' }}>
                        {testimonial.name}
                      </h3>
                      <p className={`text-base ${testimonial.companyColor}`} style={{ fontFamily: 'Inter' }}>
                        {testimonial.company}
                      </p>
                    </div>
                  </div>


                  <div
                    className={`${testimonial.quoteColor} w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0`}
                  >
                    <span className={`text-4xl font-bold ${testimonial.quoteMark} leading-none`}>
                      "
                    </span>
                  </div>
                </div>


                <p className={`${testimonial.textColor} mb-8 leading-relaxed italic text-base`} style={{ fontFamily: 'Inter' }}>
                  {testimonial.text}
                </p>


                <div className="flex gap-2">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-7 h-7 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};