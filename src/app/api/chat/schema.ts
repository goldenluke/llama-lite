import { z } from 'zod'

export const chatRequestSchema = z.object({
  prompt: z.string(),
  messages: z.array(
    z.object({
      role: z.enum(['user', 'assistant', 'system']),
      parts: z.array(z.any())
    })
  )
})
