import { z } from 'zod'
import { clientIp, fail, logLead, ok, parseBody, rateLimit } from '@/lib/api'
import { sendEmail } from '@/lib/email'

const schema = z.object({
  email: z.string().email().optional(),
  name: z.string().optional(),
  company: z.string().optional(),
  annualSpend: z.number().positive(),
  maturity: z.enum(['low', 'medium', 'high']),
  category: z.string().optional(),
})

const bands = {
  low: [0.12, 0.22], // least mature → bigger savings potential
  medium: [0.08, 0.16],
  high: [0.05, 0.1],
} as const

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`roi:${ip}`, 20, 60_000).ok)
    return fail('Too many requests, please retry shortly.', 429)

  const parsed = await parseBody(req, schema)
  if (!parsed.ok) return parsed.response
  const body = parsed.data

  const [low, high] = bands[body.maturity]
  const savings = {
    conservative: Math.round(body.annualSpend * low),
    typical: Math.round(body.annualSpend * ((low + high) / 2)),
    aggressive: Math.round(body.annualSpend * high),
  }

  if (body.email) {
    await sendEmail({
      to: body.email,
      subject: 'Your Orsay eSourcing Pro savings projection',
      text: [
        `Thank you for using the Orsay ROI calculator.`,
        '',
        `Annual spend (input): ${body.annualSpend.toLocaleString('en-IN')}`,
        `Category maturity: ${body.maturity}`,
        '',
        `Projected savings:`,
        `  Conservative: ${savings.conservative.toLocaleString('en-IN')}`,
        `  Typical:      ${savings.typical.toLocaleString('en-IN')}`,
        `  Aggressive:   ${savings.aggressive.toLocaleString('en-IN')}`,
        '',
        'These are benchmark ranges drawn from Orsay engagements. Your actual result depends on category characteristics, supplier landscape, and execution discipline.',
      ].join('\n'),
    })
  }

  logLead('roi', {
    annualSpend: body.annualSpend,
    maturity: body.maturity,
    category: body.category,
  })
  return ok({ savings })
}
