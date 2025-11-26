import Navbar from '@/components/shared/Navbar'
import Sidebar from '@/components/shared/Sidebar'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'
import { isAuthenticated } from '@/lib/utils'

export const Route = createFileRoute('/footballAi')({
  loader:() => isAuthenticated(),
  component: RouteComponent,
})

function RouteComponent() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([])
  const [input, setInput] = useState('')

  const mutation = useMutation({
    mutationFn: async (prompt: string) => {
      const res = await axios.post(
        'http://localhost:4000/chat/api/ask',
        { prompt }, 
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
      return res.data
    },
    onSuccess: (data) => {
      let aiResponse = ''
      if (Array.isArray(data) && data[0]?.generated_text) {
        aiResponse = data[0].generated_text
      } else if (data?.generated_text) {
        aiResponse = data.generated_text
      } else {
        aiResponse = JSON.stringify(data)
      }
      setMessages((prev) => [...prev, { role: 'ai', text: aiResponse }])
    },
    onError: (error) => {
      console.error('Error:', error)
      setMessages((prev) => [...prev, { role: 'ai', text: 'Sorry, there was an error processing your request.' }])
    },
  })


  const handleSend = () => {
    if (!input.trim()) return
    setMessages((prev) => [...prev, { role: 'user', text: input }])
    mutation.mutate(input)
    setInput('')
  }

  return (
    <div className="bg-slate-50 flex flex-col gap-5 h-screen">
      <Navbar />
      <div className="flex gap-5 flex-1">
        <Sidebar />
        <div className="flex-1 flex flex-col gap-3 p-4">
          <p className="font-bold font-Smooch text-xl">Football AI Chat</p>

          <div className="flex-1 overflow-y-scroll shadow-sm shadow-slate-400 bg-white rounded-3xl p-6 flex flex-col gap-5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg max-w-[80%] ${
                  m.role === 'user'
                    ? 'bg-green-500 text-white self-end'
                    : 'bg-gray-200 text-black self-start'
                }`}
              >
                {m.text}
              </div>
            ))}
            {mutation.isPending && (
              <div className="italic text-gray-500">AI is thinking...</div>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Football AI..."
              className="flex-1 border rounded-lg p-2"
            />
            <button
              onClick={handleSend}
              className="bg-green-700 text-white px-4 py-2 rounded-lg"
              disabled={mutation.isPending}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
