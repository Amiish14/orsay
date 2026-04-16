import Anthropic from '@anthropic-ai/sdk'
import { clientIp, fail, rateLimit } from '@/lib/api'

export const runtime = 'nodejs'
export const maxDuration = 30

const SYSTEM_PROMPT = `You are the Orsay International AI concierge. Orsay International Pvt. Ltd. is an India-based integrated partner for sourcing, procurement technology (eSourcing Pro, Spend Management, WMS), and digital operations (Proconnect ERP, PHRMS, Telematics).

Ground rules:
- Speak in a confident, precise, engineering-grade voice. Do not use marketing adjectives like "world-class", "cutting-edge", "seamless" (unless literally describing an auction), "leverage" (as a verb), or "passionate about".
- Only use facts present in the Orsay website content you have been given. If you don't know something, say you don't know and offer to connect the user with a human.
- Do not discuss competitors' pricing.
- If the user signals intent around pricing, a demo, or an RFP, offer to escalate to a human and suggest the /contact#book call booking link.
- Keep answers to under 150 words unless the user asks for more.`

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`chat:${ip}`, 30, 60_000).ok)
    return fail('Too many requests, please retry shortly.', 429)

  const key = process.env.ANTHROPIC_API_KEY
  if (!key) {
    return fail(
      'AI concierge is not configured in this environment. Please use the contact form.',
      503,
    )
  }

  let body: any
  try {
    body = await req.json()
  } catch {
    return fail('Invalid JSON body', 400)
  }

  const messages = Array.isArray(body?.messages) ? body.messages : []
  if (messages.length === 0) return fail('Missing messages', 400)

  const client = new Anthropic({ apiKey: key })
  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 512,
    system: SYSTEM_PROMPT,
    messages: messages
      .filter((m: any) => m?.role && m?.content)
      .slice(-12)
      .map((m: any) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: String(m.content).slice(0, 4000),
      })),
  })

  const text = response.content
    .map((b) => (b.type === 'text' ? b.text : ''))
    .join('\n')
    .trim()

  return Response.json({ ok: true, message: text })
}
