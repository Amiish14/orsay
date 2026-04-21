import { NextResponse } from 'next/server'
import { z, type ZodTypeAny } from 'zod'

export function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}

export function ok<T extends Record<string, unknown>>(data: T) {
  return json({ ok: true, ...data })
}

export function fail(message: string, status = 400) {
  return json({ ok: false, message }, status)
}

export async function parseBody<T extends ZodTypeAny>(
  req: Request,
  schema: T,
): Promise<
  | { ok: true; data: z.infer<T> }
  | { ok: false; response: Response }
> {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return {
        ok: false,
        response: fail(
          parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; '),
          400,
        ),
      }
    }
    return { ok: true, data: parsed.data }
  } catch {
    return { ok: false, response: fail('Invalid JSON body', 400) }
  }
}

/**
 * Very lightweight in-memory rate limit. For production, swap in
 * @upstash/ratelimit with a Redis REST URL.
 */
const buckets = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(key: string, limit = 10, windowMs = 60_000) {
  const now = Date.now()
  const bucket = buckets.get(key)
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return { ok: true, remaining: limit - 1 }
  }
  bucket.count += 1
  if (bucket.count > limit) {
    return { ok: false, remaining: 0, retryAfterMs: bucket.resetAt - now }
  }
  return { ok: true, remaining: limit - bucket.count }
}

export function clientIp(req: Request) {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'
  )
}

export function logLead(kind: string, data: Record<string, unknown>) {
  // Structured log — picked up by Vercel log drains or equivalent.
  console.log(
    JSON.stringify({
      at: new Date().toISOString(),
      kind,
      ...data,
    }),
  )
}
