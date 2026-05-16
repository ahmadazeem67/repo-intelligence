import { useState } from 'react'
import { Send, Lightbulb } from 'lucide-react'
import { useChatStore } from '../store/chatStore'
import { useRepositoryStore } from '../store/repositoryStore'

const suggestedQuestions = [
  '🏗️ What is the project architecture?',
  '🔐 How does authentication work?',
  '📦 What are the main dependencies?',
  '🚀 How do I get started?',
  '🔄 Explain the data flow',
  '🐛 What are common issues?'
]

function QuestionInterface() {
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const { addMessage, messages } = useChatStore()
  const { repository } = useRepositoryStore()

  const handleAsk = async () => {
    if (!question.trim()) return

    // Add user message
    addMessage({ role: 'user', content: question })
    setQuestion('')
    setLoading(true)

    try {
      // Simulate API call
      setTimeout(() => {
        const mockResponse = `Based on the analysis of ${repository.name}, here's what I found:

Your repository contains well-structured code with clear separation of concerns. The main architecture follows a modular pattern with distinct layers for different functionalities.

Key highlights:
• The codebase is organized into logical modules
• Documentation is partially complete
• Some components could benefit from additional comments
• Overall code quality is good

For more specific information, please ask detailed questions about particular files or components.`

        addMessage({ role: 'assistant', content: mockResponse })
        setLoading(false)
      }, 1500)
    } catch (err) {
      addMessage({ role: 'assistant', content: 'Sorry, I encountered an error processing your question. Please try again.' })
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Ask Questions About Your Code</h2>
        <p className="text-gray-400">Get instant insights about your repository from our AI assistant</p>
      </div>

      {/* Suggested Questions */}
      {messages.length === 0 && (
        <div className="grid grid-cols-2 gap-3">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => setQuestion(q)}
              className="card p-3 text-left hover:border-primary-500 group transition-smooth"
            >
              <p className="text-sm text-gray-300 group-hover:text-primary-400">{q}</p>
            </button>
          ))}
        </div>
      )}

      {/* Chat Messages */}
      {messages.length > 0 && (
        <div className="space-y-4 mb-6 h-96 overflow-y-auto">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-dark-800 border border-primary-500 text-gray-200'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-dark-800 border border-primary-500 px-4 py-3 rounded-lg">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse-soft"></div>
                  <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse-soft" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse-soft" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Input Area */}
      <div className="card p-4 border-primary-500 border-opacity-20">
        <div className="flex gap-3">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
            placeholder="Ask anything about your codebase..."
            className="input-field flex-1"
            disabled={loading}
          />
          <button
            onClick={handleAsk}
            disabled={!question.trim() || loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default QuestionInterface
