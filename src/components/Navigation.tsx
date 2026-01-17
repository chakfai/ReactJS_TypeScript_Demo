import React from 'react'

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <nav className="fixed w-full top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">✨</span>
            </div>
            <span className="text-2xl font-bold gradient-text">Fancy UI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="hover:text-blue-400 transition-colors duration-300">Features</a>
            <a href="#gallery" className="hover:text-blue-400 transition-colors duration-300">Gallery</a>
            <a href="#testimonials" className="hover:text-blue-400 transition-colors duration-300">Testimonials</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors duration-300">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-slideDown">
            <a href="#features" className="block py-2 hover:text-blue-400 transition-colors">Features</a>
            <a href="#gallery" className="block py-2 hover:text-blue-400 transition-colors">Gallery</a>
            <a href="#testimonials" className="block py-2 hover:text-blue-400 transition-colors">Testimonials</a>
            <a href="#contact" className="block py-2 hover:text-blue-400 transition-colors">Contact</a>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
