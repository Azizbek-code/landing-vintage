import React from "react";

const Hero = () => {
  return (
    <section className="relative hero-gradient overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-100/30 via-transparent to-accent-100/20"></div>

      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent-200/30 rounded-full filter blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary-300/20 rounded-full filter blur-3xl animate-float"></div>
      </div>

      <div className="relative section-padding">
        <div className="container-custom">
          <div className="text-center max-w-5xl mx-auto">
            <div className="mb-8">
              <div className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full shadow-lg mb-6 border border-primary-200">
                <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse mr-3"></span>
                <span className="text-primary-700 font-medium">
                  Professional Cleaning Services
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="gradient-text">Vintage Sparkle</span>
              <br />
              <span className="text-gray-800">Cleaning</span>
            </h1>

            <h2 className="text-2xl md:text-3xl lg:text-4xl text-primary-600 font-semibold mb-6">
              Where Excellence Meets Cleanliness
            </h2>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Transform your home into a pristine sanctuary with our meticulous
              cleaning services. Experience the perfect blend of vintage care
              and modern cleaning excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <a
                href="tel:+1-555-0123"
                className="btn-primary text-center shimmer-border group"
              >
                <span className="relative z-10 flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Call: (555) 012-3456
                </span>
              </a>
              <a href="#contact" className="btn-secondary text-center">
                <span className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Get Free Quote
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl mb-2">⭐</div>
                <div className="text-2xl font-bold text-gray-900">5.0</div>
                <div className="text-gray-600">Customer Rating</div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🏠</div>
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-gray-600">Homes Cleaned</div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">✨</div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/90 to-transparent"></div>
    </section>
  );
};

export default Hero;
