
"use client"

import { Bot, MessageCircle, BookOpen, Users, Shield, Zap, CheckCircle } from 'lucide-react'

export function Services() {
  const handleLearnMore = (serviceName: string) => {
    // Scroll to contact section for more information
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleGetStarted = () => {
    // Scroll to Islamic banking demo
    document.getElementById('islamic-banking')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleScheduleDemo = () => {
    // Open phone dialer
    window.open('tel:+254114330108', '_self')
  }

  const services = [
    {
      icon: BookOpen,
      title: "Islamic Banking AI",
      description: "100% Shariah-compliant consultation service providing expert guidance on Islamic banking and finance.",
      features: ["Shariah Verified", "24/7 Consultation", "Real-time Compliance"]
    },
    {
      icon: MessageCircle,
      title: "Halal Business Automation",
      description: "Streamline your operations with AI-powered workflow automation aligned with Islamic principles.",
      features: ["Custom Workflows", "Ethical AI", "Compliance Monitoring"]
    },
    {
      icon: Shield,
      title: "Shariah Compliance",
      description: "AI-enhanced verification and monitoring to ensure full compliance with Islamic finance standards.",
      features: ["Real-time Verification", "Audit Reports", "Expert Guidance"]
    },
    {
      icon: Users,
      title: "Staff Training Programs",
      description: "Comprehensive Islamic finance training programs for bank staff and financial professionals.",
      features: ["Interactive Modules", "Certification", "Progress Tracking"]
    },
    {
      icon: Bot,
      title: "Islamic Finance Chatbots",
      description: "Intelligent AI assistants trained on Islamic banking principles to serve your Muslim customers.",
      features: ["Multi-language", "24/7 Support", "Custom Training"]
    },
    {
      icon: Zap,
      title: "Custom Islamic Solutions",
      description: "Tailored AI applications designed specifically for Islamic financial institutions and businesses.",
      features: ["Bespoke Development", "Islamic Expertise", "Ongoing Support"]
    }
  ]

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-700 mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Shariah-Compliant AI Solutions
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-green-500">
              for Islamic Finance
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your Islamic banking operations with our comprehensive AI technologies, from intelligent consultation to complete automation solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 card-shadow hover:scale-105 transition-all duration-300 border border-gray-100"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-8 w-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => handleLearnMore(service.title)}
                  className="mt-6 w-full py-3 px-4 bg-gradient-to-r from-green-700 to-green-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Learn More
                </button>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Embrace Shariah-Compliant Solutions?
            </h3>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Join the growing community benefiting from our Islamic AI solutions that honor both innovation and tradition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleGetStarted}
                className="px-8 py-4 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Get Started Today
              </button>
              <button 
                onClick={handleScheduleDemo}
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-green-700 transition-all"
              >
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
