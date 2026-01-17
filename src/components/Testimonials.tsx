import React from 'react'

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  avatar: string
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Product Designer',
      content: 'This is an incredible template! The animations are smooth and the design is absolutely stunning. Highly recommend!',
      avatar: '👩‍💼'
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Frontend Developer',
      content: 'The TypeScript support and component structure are excellent. Made my development workflow so much faster.',
      avatar: '👨‍💻'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      role: 'Creative Director',
      content: 'The responsive design works perfectly across all devices. Our clients love the modern look and feel.',
      avatar: '👩‍🎨'
    },
  ]

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Loved by Users</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            See what amazing people are saying about this template
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group card p-8 border border-gray-700 hover:border-purple-500 transition-all duration-300 relative animate-fadeIn"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Star rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-xl group-hover:scale-110 transition-transform" style={{ animationDelay: `${i * 0.1}s` }}>
                    ⭐
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 mb-6 relative">
                <span className="text-3xl text-purple-500 absolute -top-2 -left-2">\"</span>
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center pt-4 border-t border-gray-700">
                <div className="text-4xl mr-4">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>

              {/* Animated quote mark */}
              <div className="absolute top-4 right-4 text-purple-500/20 text-6xl group-hover:text-purple-500/40 transition-colors duration-300">
                "
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
