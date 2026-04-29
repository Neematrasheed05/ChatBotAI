
"use client"

export function SimpleChatbot() {
  return (
    <section id="chatbot" className="min-h-screen pt-20 pb-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Experience Our Islamic Banking AI Assistant
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Try our cutting-edge Shariah-compliant consultation service. Ask questions about Islamic 
            banking, get product recommendations, and verify compliance - all powered by AI expertise.
          </p>
        </div>

        {/* Chatbot Embed */}
        <div id="chat-iframe" className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <iframe
            src="https://apps.abacus.ai/chatllm/?appId=f01eb714c&hideTopBar=2"
            width="100%"
            height="700"
            title="Islamic Banking AI Consultation"
            className="w-full"
            style={{ minHeight: '700px', border: 'none' }}
          />
        </div>
      </div>
    </section>
  )
}
