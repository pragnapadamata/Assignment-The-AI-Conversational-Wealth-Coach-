import { useState, useRef, useEffect } from 'react'
import { mentorApi } from '../services/api'

const MentorAvatar = () => (
  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fintech-orange-500 to-fintech-orange-600 flex items-center justify-center flex-shrink-0">
    <span className="text-white text-lg font-bold">₹</span>
  </div>
)

// Render mentor text: support **bold** and show disclaimer as a nice footer
function MentorMessage({ content }) {
  const disclaimerPhrase = 'educational purposes only'
  const idx = content.toLowerCase().indexOf(disclaimerPhrase)
  const hasDisclaimer = idx !== -1
  const mainContent = hasDisclaimer ? content.slice(0, idx).replace(/\n\n---\s*$/m, '').trim() : content
  const parts = mainContent.split(/\*\*(.*?)\*\*/g)
  return (
    <div className="space-y-3">
      <div className="text-slate-800 leading-relaxed whitespace-pre-wrap">
        {parts.map((p, i) => (i % 2 === 1 ? <strong key={i} className="font-semibold text-slate-900">{p}</strong> : <span key={i}>{p}</span>))}
      </div>
      {hasDisclaimer && (
        <p className="text-xs text-slate-500 italic border-t border-fintech-orange-200/60 pt-3 mt-2">
          This information is for educational purposes only and not financial advice.
        </p>
      )}
    </div>
  )
}

export default function ChatMentor() {
  const [messages, setMessages] = useState([
    {
      role: 'mentor',
      content: "Hi! I'm your AI Wealth Coach. Ask me anything about investing—mutual funds, SIPs, fixed deposits, or how to start with your surplus. I'm here to help you learn. 💡",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: text }])
    setLoading(true)

    try {
      const { data } = await mentorApi.chat(text)
      setMessages((prev) => [
        ...prev,
        { role: 'mentor', content: data.response || 'Sorry, I could not respond.' },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'mentor',
          content: err.response?.data?.error || 'Failed to connect. Is the backend running?',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const suggestedQuestions = [
    'Why should I choose mutual funds over fixed deposits?',
    'I have ₹5000 extra every month. What should I do?',
    'What is SIP and how does it work?',
    'How much should I keep as emergency fund?',
  ]

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Chat with Your Mentor</h1>
        <p className="text-slate-600">
          Ask financial questions in plain language. Get simple, educational answers.
        </p>
      </div>

      <div className="card flex flex-col h-[500px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {msg.role === 'mentor' && <MentorAvatar />}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user'
                    ? 'bg-fintech-orange-600 text-white ml-auto'
                    : 'bg-fintech-orange-50 border border-fintech-orange-200/80 text-slate-800 shadow-sm'
                }`}
              >
                {msg.role === 'mentor' ? (
                  <div className="text-sm whitespace-pre-wrap">
                    <MentorMessage content={msg.content} />
                  </div>
                ) : (
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <MentorAvatar />
              <div className="bg-fintech-orange-50 border border-fintech-orange-200/80 rounded-2xl px-4 py-3">
                <span className="inline-flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex flex-wrap gap-2 mb-3">
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setInput(q)}
                className="text-xs px-3 py-1.5 rounded-full bg-fintech-orange-50 text-fintech-orange-700 hover:bg-fintech-orange-100 transition-colors"
              >
                {q.length > 40 ? q.slice(0, 40) + '...' : q}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your financial question..."
              className="input-field flex-1"
              disabled={loading}
            />
            <button type="submit" disabled={loading} className="btn-primary px-6">
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
