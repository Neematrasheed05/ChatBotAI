
"use client"

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Download, BookOpen } from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // You can add actual form submission logic here
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleBookConsultation = () => {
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

🕌 ISLAMIC AI CONSULTATION SERVICES

✅ Our Services:
- Islamic Banking AI Consultation
- Shariah-Compliant Business Automation
- Islamic Finance Guidance
- 24/7 Expert AI Support
- Quran & Hadith Integration
- Halal Business Solutions

🏛️ FEATURED: Islamic Banking AI
- 100% Shariah compliant consultation
- Real-time Islamic guidance
- Expert knowledge base
- Kenya market specialization
- Multi-language support

💰 Pricing:
- Individual Consultation: KES 1,000 per session
- Bank Staff Training: KES 10,000 per month
- Custom Enterprise Solutions: Contact us

📞 Contact Information:
Phone: +254 114330108
Email: info@aishchat.com
P.O. Box: 3506500100 Nairobi
Location: Nairobi, Kenya

🕒 Working Hours:
Monday - Friday: 9AM - 5PM

📖 Additional Resources:
- Free Quran Translation (English)
- Islamic Banking Standards PDF
- Shariah Compliance Guidelines

Transform your business with Shariah-compliant AI automation today!
    `
    const element = document.createElement('a')
    const file = new Blob([brochureContent], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = 'aishchat-Shariah-Platform-Brochure.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      detail: "+254 114330108",
      description: "Mon-Fri: 9AM - 5PM",
      action: "tel:+254114330108"
    },
    {
      icon: Mail,
      title: "Email Us",
      detail: "info@aishchat.com",
      description: "Response within 24 hours",
      action: "mailto:info@aishchat.com"
    },
    {
      icon: MapPin,
      title: "Our Address",
      detail: "P.O. Box 3506500100",
      description: "Nairobi, Kenya",
      action: null
    },
    {
      icon: Clock,
      title: "Working Hours",
      detail: "Mon - Fri: 9AM - 5PM",
      description: "Closed on weekends",
      action: null
    }
  ]

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-700 mb-4">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Connect with Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-green-500">
              Islamic Finance Experts
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to embrace Shariah-compliant solutions? Get in touch with our experts to discuss 
            your needs and discover how our Islamic banking AI platform can serve you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Ready to Get Started?
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Whether you're seeking Islamic banking consultation, Shariah-compliant business automation, 
                or exploring our AI solutions, our team is here to provide expert guidance aligned with Islamic principles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon
                const ContactCard = ({ children }: { children: React.ReactNode }) => (
                  <div className="bg-white rounded-2xl p-6 card-shadow hover:scale-105 transition-all duration-300">
                    {children}
                  </div>
                )

                const content = (
                  <>
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-xl mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-green-700 font-medium mb-1">{item.detail}</p>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </>
                )

                return (
                  <div key={index}>
                    {item.action ? (
                      <a href={item.action} className="block">
                        <ContactCard>{content}</ContactCard>
                      </a>
                    ) : (
                      <ContactCard>{content}</ContactCard>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Quick Actions */}
            <div className="mt-8 space-y-4">
              <a
                href="#islamic-banking"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('islamic-banking')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="flex items-center p-4 bg-white rounded-xl card-shadow hover:scale-105 transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-xl mr-4">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                    Try Islamic Banking AI
                  </h4>
                  <p className="text-sm text-gray-500">Experience our Shariah-compliant consultation service</p>
                </div>
              </a>

              <button
                onClick={handleDownloadQuran}
                className="w-full flex items-center p-4 bg-white rounded-xl card-shadow hover:scale-105 transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-xl mr-4">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                    Download Quran Translation
                  </h4>
                  <p className="text-sm text-gray-500">Free English translation for your reference</p>
                </div>
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 md:p-12 card-shadow">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Send us a Message</h3>
              <p className="text-gray-600">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                    placeholder="+254 114330108"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="islamic-banking">Islamic Banking AI</option>
                    <option value="shariah-compliance">Shariah Compliance Consultation</option>
                    <option value="halal-business">Halal Business Automation</option>
                    <option value="islamic-finance">Islamic Finance Guidance</option>
                    <option value="training">Staff Training Programs</option>
                    <option value="custom">Custom Solutions</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all resize-vertical"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-700 to-green-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <Send className="mr-2 h-5 w-5" />
                Send Message
              </button>

              <p className="text-sm text-gray-500 text-center">
                By submitting this form, you agree to our privacy policy and terms of service.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Embrace Shariah-Compliant Solutions?
            </h3>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Join the growing community of businesses and individuals benefiting from our Islamic AI solutions. 
              Get started today with a free consultation aligned with Islamic principles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleBookConsultation}
                className="px-8 py-4 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Book Free Consultation
              </button>
              <button 
                onClick={handleDownloadBrochure}
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-green-700 transition-all"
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
