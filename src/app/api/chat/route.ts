import type { NextRequest } from 'next/server'
import { chatRequestSchema } from './schema'

export async function POST(req: NextRequest): Promise<Response> {
  const payload = await req.json()
  const parsed = chatRequestSchema.safeParse(payload)

  if (!parsed.success) {
    return new Response('Invalid request', { status: 400 })
  }

  const { prompt, messages } = parsed.data
  const userMessage = messages[messages.length - 1]?.parts?.[0]?.text || ''

  const ollamaRes = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'llama3',
      prompt: `${prompt}\nUser: ${userMessage}`,
      stream: false
    })
  })

  const data = await ollamaRes.json()
  const fullText = data.response || 'Erro ao gerar resposta'

  const id = crypto.randomUUID()

  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    start(controller) {
      // start
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ type: 'text-start', id })}\n\n`)
      )

      // envia em pedaços (IMPORTANTE)
      const chunkSize = 20
      for (let i = 0; i < fullText.length; i += chunkSize) {
        const chunk = fullText.slice(i, i + chunkSize)

        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              type: 'text-delta',
              id,
              delta: chunk
            })}\n\n`
          )
        )
      }

      // end
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ type: 'text-end', id })}\n\n`)
      )

      controller.enqueue(encoder.encode(`data: [DONE]\n\n`))
      controller.close()
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive'
    }
  })
}
