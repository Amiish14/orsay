import { z } from 'zod'
import {
  clientIp,
  fail,
  logLead,
  ok,
  parseBody,
  rateLimit,
} from '@/lib/api'
import { sendEmail } from '@/lib/email'

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  company: z.string().min(1).max(160),
  country: z.string().min(1).max(80),
  topic: z.string().min(1).max(80),
  message: z.string().min(10).max(4000),
  consent: z.union([z.literal('on'), z.literal('true'), z.boolean()]),
})

export async function POST(req: Request) {
  const ip = clientIp(req)
  const rl = rateLimit(`contact:${ip}`, 5, 60_000)
  if (!rl.ok) return fail('Too many requests, please retry shortly.', 429)

  const parsed = await parseBody(req, schema)
  if (!parsed.ok) return parsed.response
  const body = parsed.data

  const to = process.env.CONTACT_INBOX ?? 'connect@orsayinternational.com'
  await sendEmail({
    to,
    replyTo: body.email,
    subject: `[Orsay] Contact — ${body.topic} — ${body.company}`,
    text: [
      `Name: ${body.name}`,
      `Email: ${body.email}`,
      `Company: ${body.company}`,
      `Country: ${body.country}`,
      `Topic: ${body.topic}`,
      '',
      body.message,
      '',
      `IP: ${ip}`,
    ].join('\n'),
  })

  logLead('contact', {
    topic: body.topic,
    email: body.email,
    company: body.company,
    country: body.country,
  })

  return ok({ message: 'Thanks — we’ll respond within one working day.' })
}
