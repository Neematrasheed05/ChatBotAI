
"use client"

import { MapPin, Phone, Mail, Shield, CheckCircle } from 'lucide-react'
import Image from 'next/image'

export function SimpleFooter() {
  return (
    <footer id="contact" className="bg-gradient-to-br from-green-700 to-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div id="about">
            <div className="flex items-center mb-4">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white">
                <Image
                  src="/logo-icon.jpg"
                  alt="Shariah Standards Platform"
                  fill
                  className="object-contain p-1"
                />
              </div>
            </div>
            <p className="text-green-100 text-sm mb-4">
              Kenya's premier Shariah-compliant AI consultation platform, delivering expert Islamic 
              banking guidance and intelligent solutions rooted in Islamic principles.
            </p>
            <div className="flex items-center space-x-2 bg-green-600/50 px-3 py-2 rounded-lg">
              <Shield className="h-4 w-4 text-yellow-300" />
              <span className="text-sm text-white font-medium">100% Shariah Certified</span>
            </div>
          </div>

          {/* Get In Touch */}
          <div>
            <h4 className="text-lg font-bold mb-4 flex items-center">
              📞 Get In Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-green-300" />
                <span className="text-green-100">
                  P.O. Box 3506500100<br />Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 flex-shrink-0 text-green-300" />
                <a href="tel:+254114330108" className="text-green-100 hover:text-yellow-300 transition-colors">
                  +254 114 330 108
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 flex-shrink-0 text-green-300" />
                <a href="mailto:info@aishchat.com" className="text-green-100 hover:text-yellow-300 transition-colors">
                  info@aishchat.com
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div id="services">
            <h4 className="text-lg font-bold mb-4 flex items-center">
              ⚡ Our Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-green-300" />
                <span className="text-green-100">Islamic Banking Consultation</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-green-300" />
                <span className="text-green-100">Shariah Compliance Guidance</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-green-300" />
                <span className="text-green-100">AI-Powered Financial Solutions</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-green-300" />
                <span className="text-green-100">Business Process Automation</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-green-300" />
                <span className="text-green-100">Professional Staff Training</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-600 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-green-200">
            <p>© {new Date().getFullYear()} Shariah Standard Platform. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <button className="hover:text-yellow-300 transition-colors">Privacy Policy</button>
              <span>|</span>
              <button className="hover:text-yellow-300 transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
