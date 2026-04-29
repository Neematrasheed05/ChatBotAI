
"use client"

import { Mail, Phone, MapPin, BookOpen, Shield, Sparkles } from 'lucide-react'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-800 via-green-900 to-emerald-900 text-white relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-white shadow-lg ring-4 ring-green-400/30">
                <Image
                  src="/logo.jpg"
                  alt="aishchat Logo"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  aishchat
                </h3>
                <p className="text-sm text-green-200 font-medium">Shariah Standard Platform</p>
              </div>
            </div>
            <p className="text-green-100 text-sm leading-relaxed">
              Kenya's premier Shariah-compliant AI consultation platform, delivering expert Islamic banking guidance and intelligent solutions rooted in Islamic principles.
            </p>
            <div className="flex items-center space-x-2 bg-green-700/50 px-4 py-3 rounded-xl border border-green-600/50 backdrop-blur-sm">
              <Shield className="h-5 w-5 text-yellow-300" />
              <span className="text-sm text-green-100 font-medium">
                100% Shariah Certified
              </span>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-xl font-bold mb-6 flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-yellow-300" />
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <MapPin className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-green-300 group-hover:text-yellow-300 transition-colors" />
                <span className="text-sm text-green-100 leading-relaxed">
                  P.O. Box 3506500100<br />Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-center group">
                <Phone className="h-5 w-5 mr-3 flex-shrink-0 text-green-300 group-hover:text-yellow-300 transition-colors" />
                <a href="tel:+254114330108" className="hover:text-yellow-300 transition-colors text-sm font-medium">
                  +254 114 330 108
                </a>
              </li>
              <li className="flex items-center group">
                <Mail className="h-5 w-5 mr-3 flex-shrink-0 text-green-300 group-hover:text-yellow-300 transition-colors" />
                <a href="mailto:info@aishchat.com" className="hover:text-yellow-300 transition-colors text-sm font-medium">
                  info@aishchat.com
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 flex items-center">
              <Sparkles className="h-5 w-5 mr-2 text-yellow-300" />
              Our Services
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center text-sm text-green-100 hover:text-yellow-300 transition-colors cursor-pointer">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Islamic Banking Consultation
              </li>
              <li className="flex items-center text-sm text-green-100 hover:text-yellow-300 transition-colors cursor-pointer">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Shariah Compliance Guidance
              </li>
              <li className="flex items-center text-sm text-green-100 hover:text-yellow-300 transition-colors cursor-pointer">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                AI-Powered Financial Solutions
              </li>
              <li className="flex items-center text-sm text-green-100 hover:text-yellow-300 transition-colors cursor-pointer">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Business Process Automation
              </li>
              <li className="flex items-center text-sm text-green-100 hover:text-yellow-300 transition-colors cursor-pointer">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Professional Staff Training
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-700/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-green-300 font-medium">
              © {new Date().getFullYear()} aishchat - Shariah Standard Platform. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-green-300">
              <button className="hover:text-yellow-300 transition-colors font-medium">Privacy Policy</button>
              <span className="text-green-600">|</span>
              <button className="hover:text-yellow-300 transition-colors font-medium">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
