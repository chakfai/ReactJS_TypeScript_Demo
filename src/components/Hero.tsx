import React from 'react'

const Hero: React.FC = () => {
  return (
    <section className="pt-20 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-40 sm:w-72 h-40 sm:h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
      <div className="absolute top-40 right-10 w-40 sm:w-72 h-40 sm:h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-20 w-40 sm:w-72 h-40 sm:h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center animate-fadeIn">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
            <span className="gradient-text">Modern & Fancy</span>
            <br />
            <span className="text-white">React Interface</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-2">
            Experience the power of modern web development with stunning animations,
            responsive design, and beautiful UI components built with React, TypeScript, and Tailwind CSS.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 px-2">
            <button className="btn-primary hover:translate-y-[-4px] hover:shadow-2xl transition-all duration-300 text-sm sm:text-base">
              Get Started
            </button>
            <button className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold text-white border-2 border-purple-500 hover:bg-purple-500/20 transition-all duration-300 text-sm sm:text-base">
              Learn More
            </button>
          </div>

          {/* Hero Image */}
          <div className="mt-8 sm:mt-12 animate-slideUp">
            <div className="relative mx-2 sm:mx-0">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl sm:rounded-3xl blur-2xl opacity-30"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-gray-600">
                <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl sm:rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-2 sm:mb-4 animate-glow">
                      <svg className="w-6 sm:w-8 h-6 sm:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm">Click to explore</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
