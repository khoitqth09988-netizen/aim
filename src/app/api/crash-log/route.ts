import { NextRequest, NextResponse } from 'next/server';
import { appendFileSync } from 'node:fs';
import { join } from 'node:path';

// Diagnostic endpoint: the client POSTs the real exception thrown during
// createArenaWorld so we can read the actual cause from the server log file
// instead of guessing from a generic "WebGL" message.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const entry = JSON.stringify({
      ts: new Date().toISOString(),
      msg: body?.message ?? 'unknown',
      stack: body?.stack ?? null,
    });
    appendFileSync(join(process.cwd(), '.crash-log.jsonl'), entry + '\n', 'utf8');
  } catch {
    // Never fail the request over logging.
  }
  return NextResponse.json({ ok: true });
}
