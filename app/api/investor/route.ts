import { z } from 'zod'
import { clientIp, fail, logLead, ok, parseBody, rateLimit } from '@/lib/api'
import { sendEmail } from '@/lib/email'

const schema = z.object({
  name: z.string().min(2),
  title: z.string().min(1),
  firm: z.string().min(1),
  website: z.string().optional(),
  aum: z.string().min(1),
  country: z.string().min(1),
  thesis: z.string().min(20).max(4000),
  engagement: z.string().min(1),
  consent: z.union([z.literal('on'), z.literal('true'), z.boolean()]),
})

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`investor:${ip}`, 3, 60_000).ok)
    return fail('Too many requests, please retry shortly.', 429)

  const parsed = await parseBody(req, schema)
  if (!parsed.ok) return parsed.response
  const body = parsed.data

  const to =
    process.env.INVESTOR_INBOX ?? 'investor-relations@orsayinternational.com'
  await sendEmail({
    to,
    subject: `[Orsay IR] Enquiry — ${body.firm} (${body.aum}) — ${body.engagement}`,
    text: [
      `Name: ${body.name}`,
      `Title: ${body.title}`,
      `Firm: ${body.firm}`,
      `AUM: ${body.aum}`,
      `Country: ${body.country}`,
      `Website: ${body.website ?? '-'}`,
      `Expected engagement: ${body.engagement}`,
      '',
      'Mandate thesis:',
      body.thesis,
    ].join('\n'),
  })

  logLead('investor', { firm: body.firm, engagement: body.engagement })
  return ok({
    message: 'Thanks. A Director will respond within three working days under NDA.',
  })
}
