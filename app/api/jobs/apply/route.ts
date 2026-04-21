import { clientIp, fail, logLead, ok, rateLimit } from '@/lib/api'
import { sendEmail } from '@/lib/email'

export const runtime = 'nodejs'
export const maxDuration = 30

const MAX_BYTES = 5 * 1024 * 1024

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`jobs-apply:${ip}`, 5, 60_000).ok)
    return fail('Too many requests, please retry shortly.', 429)

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return fail('Invalid form payload', 400)
  }

  const role = String(form.get('role') ?? '')
  const name = String(form.get('name') ?? '')
  const email = String(form.get('email') ?? '')
  const phone = String(form.get('phone') ?? '')
  const linkedin = String(form.get('linkedin') ?? '')
  const notice = String(form.get('notice') ?? '')
  const ctc = String(form.get('ctc') ?? '')
  const note = String(form.get('note') ?? '')
  const consent = form.get('consent')

  if (!role || !name || !email || !note || !consent) {
    return fail('Missing required fields', 400)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail('Invalid email', 400)
  }

  const cv = form.get('cv')
  if (!(cv instanceof File)) {
    return fail('CV is required (PDF)', 400)
  }
  if (cv.size > MAX_BYTES) {
    return fail('CV exceeds 5 MB limit', 400)
  }
  if (cv.type && cv.type !== 'application/pdf') {
    return fail('CV must be a PDF', 400)
  }

  // In production: upload the CV to S3 using AWS SDK and include the URL in the email.
  // For the scaffold, we log metadata only and notify the careers inbox.
  const to = process.env.CAREERS_INBOX ?? 'careers@orsayinternational.com'
  await sendEmail({
    to,
    replyTo: email,
    subject: `[Careers] ${role} — ${name}`,
    text: [
      `Role: ${role}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `LinkedIn: ${linkedin}`,
      `Notice period: ${notice}`,
      `Expected CTC: ${ctc}`,
      '',
      'Cover note:',
      note,
      '',
      `CV file: ${cv.name} (${Math.round(cv.size / 1024)} KB, ${cv.type})`,
    ].join('\n'),
  })

  logLead('job-application', { role, name, email, cvBytes: cv.size })
  return ok({ message: 'Thanks — we’ll review and respond within ten working days.' })
}
