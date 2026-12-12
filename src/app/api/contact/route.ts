import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validations';
import { checkRateLimit, pruneRateLimits } from '@/lib/rate-limit';

export const runtime = 'nodejs';

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'local';
}

export async function POST(request: Request) {
  const rate = checkRateLimit(clientKey(request));
  pruneRateLimits();

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many messages. Please try again in about ${rate.retryAfterSeconds} seconds.`
      },
      { status: 429 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request. Please try again.' },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', fieldErrors },
      { status: 422 }
    );
  }

  // Email delivery is intentionally not configured — this deployment runs with
  // zero environment variables. The submission is validated and rate limited
  // server-side, and the visitor is told plainly to reach out directly instead
  // of being shown a false "message sent" confirmation.
  return NextResponse.json(
    {
      ok: true,
      delivered: false,
      message:
        'Direct email delivery is not configured on this deployment yet.'
    },
    { status: 200 }
  );
}
