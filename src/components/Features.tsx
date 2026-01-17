import React from 'react'

interface Feature {
  id: number
  icon: string
  title: string
  description: string
  color: string
}

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      id: 1,
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Built with Vite for blazingly fast development and production builds.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 2,
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Modern UI components with stunning gradients and smooth animations.',
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 3,
      icon: '📱',
      title: 'Responsive',
      description: 'Fully responsive design that looks perfect on all devices and screen sizes.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 4,
      icon: '🔧',
      title: 'Type Safe',
      description: 'Built with TypeScript for better code quality and developer experience.',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 5,
      icon: '🚀',
      title: 'Production Ready',
      description: 'Optimized and ready for deployment with best practices included.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 6,
      icon: '✨',
      title: 'Animations',
      description: 'Smooth, performant animations that enhance user experience.',
      color: 'from-violet-500 to-fuchsia-500'
    },
  ]

  return (
    <section id="features" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-16 animate-fadeIn">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-2">
            Everything you need to build amazing web applications
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="group card p-6 sm:p-8 border border-gray-700 hover:border-gray-500 transition-all duration-300 animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}></div>

              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-r ${feature.color} rounded-lg mb-3 sm:mb-4 text-xl sm:text-2xl group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text transition-all duration-300" style={{
                  backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
                }}>
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Animated arrow */}
                <div className="flex items-center mt-3 sm:mt-4 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-[-8px] group-hover:translate-x-0">
                  <span className="text-xs sm:text-sm font-semibold">Learn more</span>
                  <svg className="w-3 sm:w-4 h-3 sm:h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
