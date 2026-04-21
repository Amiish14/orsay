import { z } from 'zod'
import { clientIp, fail, logLead, ok, parseBody, rateLimit } from '@/lib/api'
import { sendEmail } from '@/lib/email'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(1),
  country: z.string().min(1),
  website: z.string().optional(),
  track: z.string().min(1),
  clientBase: z.string().max(2000).optional(),
  consent: z.union([z.literal('on'), z.literal('true'), z.boolean()]),
})

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`partner:${ip}`, 5, 60_000).ok)
    return fail('Too many requests, please retry shortly.', 429)

  const parsed = await parseBody(req, schema)
  if (!parsed.ok) return parsed.response
  const body = parsed.data

  await sendEmail({
    to: process.env.CONTACT_INBOX ?? 'connect@orsayinternational.com',
    replyTo: body.email,
    subject: `[Orsay] Partner application — ${body.track} — ${body.company}`,
    text: [
      `Track: ${body.track}`,
      `Company: ${body.company}`,
      `Country: ${body.country}`,
      `Website: ${body.website ?? '-'}`,
      `Contact: ${body.name} <${body.email}>`,
      '',
      'Client base:',
      body.clientBase ?? '(not provided)',
    ].join('\n'),
  })

  logLead('partner', { company: body.company, track: body.track })
  return ok({ message: 'Thanks — a Director will review and respond within five working days.' })
}
