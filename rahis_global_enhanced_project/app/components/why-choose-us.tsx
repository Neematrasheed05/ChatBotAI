
import { Award, Clock, Shield, Users, Globe, Zap } from 'lucide-react'

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: "100% Shariah Compliant",
      description: "All our AI solutions are developed and verified to be fully compliant with Islamic principles and Shariah law."
    },
    {
      icon: Clock,
      title: "24/7 Support & Monitoring",
      description: "Round-the-clock technical support and system monitoring to ensure your Islamic AI solutions run smoothly at all times."
    },
    {
      icon: Award,
      title: "Islamic Finance Expertise",
      description: "Deep knowledge of Islamic banking principles combined with cutting-edge AI technology for authentic Shariah-compliant solutions."
    },
    {
      icon: Users,
      title: "Local Market Understanding",
      description: "Deep understanding of Kenyan business culture and specific market needs, especially in the Islamic finance sector."
    },
    {
      icon: Globe,
      title: "Scalable Solutions",
      description: "Future-ready Islamic AI solutions that grow with your business, from startup to enterprise-level implementations."
    },
    {
      icon: Zap,
      title: "Rapid Implementation",
      description: "Quick deployment and integration with minimal disruption to your existing Islamic banking operations."
    }
  ]

  const stats = [
    {
      number: "100%",
      label: "Shariah Compliant",
      description: "Every solution verified by Islamic scholars"
    },
    {
      number: "24/7",
      label: "AI Consultation",
      description: "Round-the-clock Islamic banking guidance"
    },
    {
      number: "99.9%",
      label: "Uptime Guarantee",
      description: "Reliable performance you can count on"
    },
    {
      number: "Expert",
      label: "Islamic Knowledge",
      description: "Trained on authentic sources"
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-700 mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Kenya's Most Trusted
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-green-500">
              Islamic AI Platform
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine cutting-edge AI technology with authentic Islamic knowledge to deliver 
            Shariah-compliant solutions that truly serve the Muslim community in Kenya.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={index}
                className="group bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-8 w-8" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors">
                  {reason.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted Islamic AI Solutions
            </h3>
            <p className="text-green-100 text-lg max-w-2xl mx-auto">
              Our commitment to Islamic principles and technological excellence drives everything we do for Kenya's Muslim community.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-yellow-300 mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-green-100">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 md:p-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-2xl mb-6">
              <Shield className="h-8 w-8" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              To provide accessible, Shariah-compliant AI technology to Kenya's Muslim community and Islamic 
              financial institutions, maintaining the highest standards of ethical AI practices while honoring 
              Islamic principles in every solution we deliver.
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-8 md:p-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-2xl mb-6">
              <Globe className="h-8 w-8" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              To be East Africa's leading Shariah-compliant AI innovation hub, pioneering Islamic 
              financial technology solutions that bridge traditional Islamic banking principles 
              with modern artificial intelligence capabilities.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
