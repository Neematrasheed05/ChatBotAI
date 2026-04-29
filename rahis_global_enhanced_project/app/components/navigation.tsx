
"use client"

import { useState } from 'react'
import { Menu, X, Phone, Mail, Download } from 'lucide-react'
import Image from 'next/image'

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const handleDownloadQuran = () => {
    window.open('/quran-translation.pdf', '_blank')
  }

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <div className="flex items-center">
            <div className="relative h-12 w-12 mr-3">
              <Image 
                src="/logo.jpg"
                alt="aishchat logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <div className="text-xl font-bold bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
                aishchat
              </div>
              <div className="text-[10px] text-gray-600 font-medium uppercase tracking-wide">
                Shariah Standards AI Platform
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-gray-700 hover:text-green-600 transition-colors text-sm font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-green-600 transition-colors text-sm font-medium"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('islamic-banking')}
              className="text-gray-700 hover:text-green-600 transition-colors text-sm font-medium"
            >
              Islamic Banking AI
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-green-600 transition-colors text-sm font-medium"
            >
              About
            </button>
            <button 
              onClick={handleDownloadQuran}
              className="text-gray-700 hover:text-green-600 transition-colors text-sm font-medium flex items-center"
            >
              <Download className="h-3.5 w-3.5 mr-1" />
              Quran
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-green-600 transition-colors text-sm font-medium"
            >
              Contact
            </button>
          </div>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+254114330108" className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors">
              <Phone className="h-4 w-4 mr-1" />
              +254 114330108
            </a>
            <a href="mailto:info@aishchat.com" className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors">
              <Mail className="h-4 w-4 mr-1" />
              info@aishchat.com
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-green-600 text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-gray-700 hover:text-green-600 text-left"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('islamic-banking')}
                className="text-gray-700 hover:text-green-600 text-left"
              >
                Islamic Banking AI
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-green-600 text-left"
              >
                About
              </button>
              <button 
                onClick={handleDownloadQuran}
                className="text-gray-700 hover:text-green-600 text-left flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Quran Translation
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-green-600 text-left"
              >
                Contact
              </button>
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <a href="tel:+254114330108" className="flex items-center text-sm text-gray-600">
                  <Phone className="h-4 w-4 mr-2" />
                  +254 114330108
                </a>
                <a href="mailto:info@aishchat.com" className="flex items-center text-sm text-gray-600">
                  <Mail className="h-4 w-4 mr-2" />
                  info@aishchat.com
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
