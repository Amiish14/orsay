import { z } from 'zod'
import { clientIp, fail, logLead, ok, parseBody, rateLimit } from '@/lib/api'
import { sendEmail } from '@/lib/email'

const schema = z.object({
  industry: z.string().min(1),
  activity: z.enum(['Sourcing', 'Selling', 'Both']),
  value: z.string().min(1),
  timeline: z.enum(['0-3m', '3-6m', '6-12m', '12m+']),
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(1),
})

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`market-entry:${ip}`, 5, 60_000).ok)
    return fail('Too many requests, please retry shortly.', 429)

  const parsed = await parseBody(req, schema)
  if (!parsed.ok) return parsed.response
  const body = parsed.data

  // In production: generate a personalised 2-page PDF via Claude + puppeteer
  // and attach. Here we send a summary confirmation to the user and notify
  // the Orsay inbox with the captured inputs.
  await sendEmail({
    to: body.email,
    subject: 'Your India Market-Entry brief is on its way',
    text: [
      `Hi ${body.name.split(' ')[0]},`,
      '',
      'Thanks for using the India Market-Entry Wizard. An Orsay lead is preparing your personalised 2-page brief based on the inputs below — you’ll receive it within one working day.',
      '',
      `Industry: ${body.industry}`,
      `Activity: ${body.activity}`,
      `Annual India-facing value: ${body.value}`,
      `Timeline: ${body.timeline}`,
      '',
      'If you’d like to discuss it sooner, book a 30-minute call at https://orsayinternational.com/contact#book',
      '',
      '— Orsay International',
    ].join('\n'),
  })

  await sendEmail({
    to: process.env.CONTACT_INBOX ?? 'connect@orsayinternational.com',
    replyTo: body.email,
    subject: `[Wizard] ${body.industry} · ${body.activity} · ${body.company}`,
    text: JSON.stringify(body, null, 2),
  })

  logLead('market-entry', {
    industry: body.industry,
    activity: body.activity,
    timeline: body.timeline,
  })
  return ok({
    message:
      'Thanks — your personalised brief will land in your inbox within one working day.',
  })
}
