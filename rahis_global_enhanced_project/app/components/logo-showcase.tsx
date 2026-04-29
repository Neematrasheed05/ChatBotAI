
"use client"

import Image from 'next/image'

export function LogoShowcase() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-green-50 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-green-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center justify-center">
          {/* Logo Only - No Text */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[32rem] lg:h-[32rem] group">
            {/* Animated gradient glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-400 via-emerald-500 to-green-600 rounded-full opacity-20 group-hover:opacity-30 transition-all duration-500 animate-pulse blur-xl"></div>
            
            {/* Outer ring */}
            <div className="absolute inset-4 border-4 border-green-200 rounded-full animate-spin-slow"></div>
            
            {/* Logo container */}
            <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl border-8 border-white group-hover:scale-105 group-hover:rotate-3 transition-all duration-500 bg-white">
              <Image
                src="/logo.jpg"
                alt="aishchat Logo"
                fill
                className="object-contain p-8"
                priority
              />
            </div>
            
            {/* Floating decorative elements */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-80 animate-bounce"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full opacity-80 animate-bounce delay-300"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
