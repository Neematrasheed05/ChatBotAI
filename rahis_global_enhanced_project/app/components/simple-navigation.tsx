
"use client"

import { Download, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'

export function SimpleNavigation() {
  const { data: session, status } = useSession() || {}

  const handleDownloadQuran = () => {
    window.open('/quran-translation.pdf', '_blank')
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <div className="flex items-center">
            <div className="relative h-12 w-12">
              <Image
                src="/logo-icon.jpg"
                alt="Shariah Standards Platform"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('home')} className="text-sm text-gray-700 hover:text-green-600 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-sm text-gray-700 hover:text-green-600 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('chatbot')} className="text-sm text-gray-700 hover:text-green-600 transition-colors">
              Islamic Banking AI
            </button>
            <button onClick={() => scrollToSection('about')} className="text-sm text-gray-700 hover:text-green-600 transition-colors">
              About
            </button>
            <button 
              onClick={handleDownloadQuran}
              className="flex items-center text-sm text-gray-700 hover:text-green-600 transition-colors"
            >
              <Download className="h-4 w-4 mr-1" />
              Quran
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-sm text-gray-700 hover:text-green-600 transition-colors">
              Contact
            </button>
            <div className="flex items-center space-x-4 text-xs text-gray-600 border-l border-gray-300 pl-6">
              <span>📞 +254 114330108</span>
              <span>✉️ info@aishchat.com</span>
            </div>
            {status === "authenticated" ? (
              <Button asChild size="sm" className="bg-green-600 hover:bg-green-700">
                <Link href="/dashboard">
                  <User className="h-4 w-4 mr-2" />
                  Dashboard
                </Link>
              </Button>
            ) : (
              <Button asChild size="sm" className="bg-green-600 hover:bg-green-700">
                <Link href="/auth/login">
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700">
            <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
