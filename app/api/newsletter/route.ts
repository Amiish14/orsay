import { z } from 'zod'
import { clientIp, fail, logLead, ok, parseBody, rateLimit } from '@/lib/api'
import { sendEmail } from '@/lib/email'

const schema = z.object({
  email: z.string().email(),
})

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`newsletter:${ip}`, 5, 60_000).ok)
    return fail('Too many requests, please retry shortly.', 429)

  const parsed = await parseBody(req, schema)
  if (!parsed.ok) return parsed.response
  const { email } = parsed.data

  // In production wire to Resend Audience / HubSpot / Mailchimp.
  await sendEmail({
    to: email,
    subject: 'Confirm your Orsay subscription',
    text: 'Please confirm your subscription to the India Procurement Monthly by replying to this email. We send one email on the last Friday of every month.',
  })

  logLead('newsletter', { email })
  return ok({
    message:
      'Check your inbox — confirm to complete subscription.',
  })
}
