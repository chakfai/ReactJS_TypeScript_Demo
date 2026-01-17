import React, { useState } from 'react'

interface GalleryItem {
  id: number
  title: string
  category: string
  gradient: string
  icon: string
}

const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const items: GalleryItem[] = [
    { id: 1, title: 'Dashboard UI', category: 'design', gradient: 'from-blue-500 to-cyan-500', icon: '📊' },
    { id: 2, title: 'Mobile App', category: 'mobile', gradient: 'from-purple-500 to-pink-500', icon: '📱' },
    { id: 3, title: 'Web Design', category: 'design', gradient: 'from-green-500 to-emerald-500', icon: '🎨' },
    { id: 4, title: 'Analytics', category: 'analytics', gradient: 'from-yellow-500 to-orange-500', icon: '📈' },
    { id: 5, title: 'E-Commerce', category: 'mobile', gradient: 'from-red-500 to-pink-500', icon: '🛍️' },
    { id: 6, title: 'SaaS Platform', category: 'design', gradient: 'from-indigo-500 to-purple-500', icon: '💼' },
  ]

  const categories = ['all', 'design', 'mobile', 'analytics']

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(item => item.category === selectedCategory)

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fadeIn">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Gallery Showcase</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Beautiful designs and creative projects
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 capitalize ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-100 group-hover:opacity-80 transition-opacity duration-300`}></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 z-10">
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-center mb-2">{item.title}</h3>
                <p className="text-white/80 text-center text-sm capitalize">{item.category}</p>
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 z-20"></div>

              {/* Floating animation */}
              <div className="absolute inset-0 transform scale-100 group-hover:scale-110 transition-transform duration-500 origin-center"></div>

              {/* Bottom decoration */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
