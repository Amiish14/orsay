import { Resend } from 'resend'

const apiKey = process.env.RESEND_API_KEY
const from = process.env.RESEND_FROM_EMAIL ?? 'no-reply@orsayinternational.com'

export const resend = apiKey ? new Resend(apiKey) : null

export async function sendEmail(opts: {
  to: string | string[]
  subject: string
  text: string
  replyTo?: string
}) {
  if (!resend) {
    // When RESEND_API_KEY is not set (local dev), don't fail the request —
    // just log what would have been sent. Production requires the key.
    console.log('[email:dry-run]', opts)
    return { dryRun: true }
  }
  await resend.emails.send({
    from,
    to: opts.to,
    subject: opts.subject,
    text: opts.text,
    reply_to: opts.replyTo,
  })
  return { sent: true }
}
