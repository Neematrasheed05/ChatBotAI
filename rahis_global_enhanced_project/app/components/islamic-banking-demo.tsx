
"use client"

import { useState } from 'react'
import { Shield, MessageCircle, TrendingUp, Users, Star, CheckCircle, Phone, ArrowRight, Download, BookOpen } from 'lucide-react'

export function IslamicBankingDemo() {
  const [activeTab, setActiveTab] = useState('demo')

  const handleGetStarted = (planType: string) => {
    // Scroll to contact section
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleScheduleConsultation = () => {
    // Open phone dialer
    window.open('tel:+254114330108', '_self')
  }

  const handleDownloadQuran = () => {
    window.open('/quran-translation.pdf', '_blank')
  }

  const handleDownloadBrochure = () => {
    // Create a simple data URL for download
    const brochureContent = `
aishchat - Shariah Standard AI Platform

🕌 ISLAMIC BANKING AI CONSULTATION SERVICE

✅ Features:
- 100% Shariah compliant banking guidance
- 24/7 AI-powered consultation
- Real-time compliance verification
- Expert Islamic finance knowledge
- Kenya market specialization

💰 Pricing:
- Individual Consultation: KES 1,000 per session
- Bank Staff Training: KES 10,000 per month

📞 Contact:
Phone: +254 114330108
Email: info@aishchat.com
P.O. Box: 3506500100 Nairobi

Transform your Islamic banking operations with AI today!
    `
    const element = document.createElement('a')
    const file = new Blob([brochureContent], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = 'aishchat-Islamic-Banking-AI-Brochure.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const features = [
    {
      icon: Shield,
      title: "100% Shariah Compliant",
      description: "AI-powered consultation ensuring full compliance with Islamic banking principles and Shariah law."
    },
    {
      icon: MessageCircle,
      title: "24/7 Expert Consultation",
      description: "Instant access to Islamic banking expertise through our intelligent consultation system."
    },
    {
      icon: TrendingUp,
      title: "Market Intelligence",
      description: "Real-time insights into Kenya's Islamic finance market trends and opportunities."
    },
    {
      icon: Users,
      title: "Staff Training Programs",
      description: "Comprehensive AI-assisted training for banking staff on Islamic finance principles."
    }
  ]

  const pricingPlans = [
    {
      name: "Individual Consultation",
      price: "KES 1,000",
      period: "per session",
      description: "Perfect for individuals and small businesses",
      features: [
        "30-minute expert consultation",
        "Shariah compliance verification",
        "Product recommendation",
        "Documentation review",
        "Follow-up support"
      ],
      popular: false
    },
    {
      name: "Bank Staff Training",
      price: "KES 10,000",
      period: "per month",
      description: "Comprehensive training for financial institutions",
      features: [
        "Unlimited staff access",
        "Interactive training modules",
        "Certification programs",
        "Progress tracking",
        "24/7 support portal",
        "Custom content creation"
      ],
      popular: true
    }
  ]

  const testimonials = [
    {
      name: "Ahmed Hassan",
      position: "Branch Manager, Islamic Bank Kenya",
      content: "The aishchat platform has transformed how we serve our customers. The compliance accuracy and Islamic knowledge is exceptional.",
      rating: 5
    },
    {
      name: "Fatima Al-Zahra",
      position: "Islamic Finance Consultant",
      content: "An invaluable tool for ensuring Shariah compliance. The AI understands complex Islamic finance principles remarkably well.",
      rating: 5
    }
  ]

  return (
    <section id="islamic-banking" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-700 mb-4">
            <Shield className="h-4 w-4 mr-2" />
            Featured AI Solution
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Islamic Banking
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-green-500">
              AI Consultation
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Revolutionary AI-powered Shariah Standard Islamic Banking consultation service designed specifically for 
            Kenya's growing Islamic finance market. Get expert guidance that's 100% compliant with Islamic principles.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center mb-12 bg-white rounded-2xl p-2 max-w-2xl mx-auto shadow-lg">
          <button
            onClick={() => setActiveTab('demo')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'demo'
                ? 'bg-gradient-to-r from-green-700 to-green-500 text-white shadow-md'
                : 'text-gray-600 hover:text-green-700'
            }`}
          >
            Live Demo
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'features'
                ? 'bg-gradient-to-r from-green-700 to-green-500 text-white shadow-md'
                : 'text-gray-600 hover:text-green-700'
            }`}
          >
            Features
          </button>
          <button
            onClick={() => setActiveTab('pricing')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'pricing'
                ? 'bg-gradient-to-r from-green-700 to-green-500 text-white shadow-md'
                : 'text-gray-600 hover:text-green-700'
            }`}
          >
            Pricing
          </button>
        </div>

        {/* Content Based on Active Tab */}
        {activeTab === 'demo' && (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Experience Our Islamic Banking AI Assistant
                </h3>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Try our cutting-edge Shariah-compliant consultation service. Ask questions about Islamic banking, 
                  get product recommendations, and verify compliance - all powered by AI expertise.
                </p>
              </div>

              {/* Embedded Chatbot */}
              <div className="chatbot-container bg-gray-50 rounded-2xl p-4 mb-8">
                <div className="w-full h-[800px] min-h-[600px]">
                  <iframe
                    src="https://apps.abacus.ai/chatllm/?appId=f01eb714c&hideTopBar=2"
                    width="100%"
                    height="100%"
                    title="Islamic Banking AI Consultation"
                    className="w-full h-full"
                    style={{ minHeight: '600px' }}
                  />
                </div>
              </div>

              {/* Demo Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-6 bg-green-50 rounded-xl">
                  <Shield className="h-12 w-12 text-green-700 mx-auto mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2">Shariah Verified</h4>
                  <p className="text-sm text-gray-600">Every response is verified against Islamic banking principles</p>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-xl">
                  <MessageCircle className="h-12 w-12 text-green-700 mx-auto mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2">Instant Consultation</h4>
                  <p className="text-sm text-gray-600">Get expert advice in real-time, 24/7 availability</p>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-xl">
                  <BookOpen className="h-12 w-12 text-green-700 mx-auto mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2">Quran & Hadith Based</h4>
                  <p className="text-sm text-gray-600">Guidance rooted in authentic Islamic sources</p>
                </div>
              </div>

              {/* Quran Download Button */}
              <div className="text-center">
                <button
                  onClick={handleDownloadQuran}
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-700 to-green-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Quran Translation (English)
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="bg-white rounded-2xl p-8 card-shadow hover:scale-105 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-2xl mb-6">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        )}

        {activeTab === 'pricing' && (
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {pricingPlans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative bg-white rounded-3xl p-8 card-shadow hover:scale-105 transition-all duration-300 ${
                    plan.popular ? 'ring-4 ring-green-500 ring-opacity-50' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-green-700 to-green-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-4">{plan.description}</p>
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-500 ml-2">/ {plan.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleGetStarted(plan.name)}
                    className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-green-700 to-green-500 text-white hover:shadow-lg transform hover:scale-105'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="bg-white rounded-3xl p-8 md:p-12 card-shadow">
              <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
                What Our Clients Say
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.position}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Islamic Banking in Kenya?
            </h3>
            <p className="text-green-100 text-lg mb-8 max-w-3xl mx-auto">
              Join the revolution in Shariah-compliant financial services. Our AI consultation service 
              is trusted by leading banks and financial institutions across Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={handleScheduleConsultation}
                className="group inline-flex items-center px-8 py-4 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="mr-2 h-5 w-5" />
                Schedule Consultation
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={handleDownloadBrochure}
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-green-700 transition-all duration-300"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
