import { useMutation } from "@tanstack/react-query"
import axios from "axios"

export function useAiMutation({setMessages}: {setMessages: React.Dispatch<React.SetStateAction<{ role: 'user' | 'ai'; text: string }[]>>}) {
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
      });

      return mutation;
}