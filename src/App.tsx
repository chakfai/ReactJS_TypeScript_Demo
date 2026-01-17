import { useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      <Navigation />
      <Hero />
      <Features />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}

export default App

