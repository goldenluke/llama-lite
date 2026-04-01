import type { ChatMessage } from '@/lib/types'
import { DefaultChatTransport } from 'ai'

export function createChatTransport() {
  return new DefaultChatTransport<ChatMessage>({
    api: '/api/chat',
    prepareSendMessagesRequest: ({ messages, body, headers }) => {
      // Extrai o prompt da persona ou usa o padrão
      const prompt = body?.personaPrompt || body?.prompt || '';
      
      return {
        headers: {
          ...headers,
          'Content-Type': 'application/json',
        },
        body: {
          prompt,
          // Envia apenas o essencial para não quebrar a Groq
          messages: messages.map(({ role, parts }) => ({ role, parts }))
        }
      }
    }
  })
}
