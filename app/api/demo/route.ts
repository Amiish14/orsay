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
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(1),
  country: z.string().min(1),
  product: z.enum([
    'esourcing-pro',
    'proconnect-erp',
    'phrms',
    'wms',
    'telematics',
    'spend-management',
  ]),
  message: z.string().max(2000).optional(),
})

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`demo:${ip}`, 5, 60_000).ok)
    return fail('Too many requests, please retry shortly.', 429)

  const parsed = await parseBody(req, schema)
  if (!parsed.ok) return parsed.response
  const body = parsed.data

  await sendEmail({
    to: process.env.CONTACT_INBOX ?? 'connect@orsayinternational.com',
    replyTo: body.email,
    subject: `[Orsay] Demo request — ${body.product} — ${body.company}`,
    text: [
      `Product: ${body.product}`,
      `Name: ${body.name}`,
      `Email: ${body.email}`,
      `Company: ${body.company}`,
      `Country: ${body.country}`,
      '',
      body.message ?? '(no message)',
    ].join('\n'),
  })

  logLead('demo', { product: body.product, company: body.company })

  return ok({
    message: 'Thanks — a product lead will reach out to book a walkthrough.',
    calendarUrl: 'https://calendly.com/orsay-international/30min',
  })
}
