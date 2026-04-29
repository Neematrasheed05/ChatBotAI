"use client"

import { SimpleNavigation } from '@/components/simple-navigation'
import { SimpleChatbot } from '@/components/simple-chatbot'
import { SimpleFooter } from '@/components/simple-footer'

export default function Home() {
  return (
    <main id="home" className="min-h-screen bg-white">
      <SimpleNavigation />
      <SimpleChatbot />
      <SimpleFooter />
    </main>
  )
}
