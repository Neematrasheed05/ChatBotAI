
"use client"

import { ArrowRight, BookOpen, Sparkles, Download } from 'lucide-react'

export function Hero() {
  const scrollToDemo = () => {
    const element = document.getElementById('islamic-banking')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleDownloadQuran = () => {
    window.open('/quran-translation.pdf', '_blank')
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-700 via-green-600 to-emerald-600 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-30 animate-pulse">
        <BookOpen className="h-16 w-16 text-white" />
      </div>
      <div className="absolute top-40 right-20 opacity-30 animate-pulse delay-700">
        <Sparkles className="h-12 w-12 text-white" />
      </div>
      <div className="absolute bottom-40 left-20 opacity-30 animate-pulse delay-1000">
        <Sparkles className="h-10 w-10 text-white" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10">
        <div className="mb-8">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/20 backdrop-blur-sm border border-white/30">
            <BookOpen className="h-4 w-4 mr-2" />
            Shariah-Compliant AI Solutions
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Your Trusted Islamic
          <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent mt-2">
            Banking AI Platform
          </span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-4xl mx-auto leading-relaxed">
          Experience Kenya's premier Shariah Standard AI consultation platform offering 100% compliant 
          Islamic banking guidance, business automation, and intelligent solutions rooted in Islamic principles.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button
            onClick={scrollToDemo}
            className="group inline-flex items-center px-8 py-4 bg-white text-green-700 font-semibold rounded-xl hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Try Islamic Banking AI
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={handleDownloadQuran}
            className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-green-700 transition-all duration-300"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Quran Translation
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold text-yellow-300">100%</div>
            <div className="text-green-100">Shariah Compliant</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold text-yellow-300">24/7</div>
            <div className="text-green-100">AI Consultation</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold text-yellow-300">Expert</div>
            <div className="text-green-100">Islamic Finance Guidance</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}
