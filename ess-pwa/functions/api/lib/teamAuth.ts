/**
 * Shared team access-code check for the /api routes.
 *
 * The code lives only in the Cloudflare Pages environment (TEAM_ACCESS_CODE),
 * never in the repo or the browser bundle. The app sends it in the
 * X-Team-Code header. If TEAM_ACCESS_CODE is not set, every request is refused.
 */

export interface TeamAuthEnv {
  TEAM_ACCESS_CODE?: string;
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

async function sha256(text: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
}

// Compare fixed-length digests so the time taken does not reveal how much of the code matched.
async function sameSecret(a: string, b: string): Promise<boolean> {
  const [x, y] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

/** Returns null when the request carries the right code, otherwise the error Response to send. */
export async function requireTeamCode(request: Request, env: TeamAuthEnv): Promise<Response | null> {
  const expected = env.TEAM_ACCESS_CODE;
  if (!expected) {
    return json(503, { success: false, error: 'Server misconfigured: TEAM_ACCESS_CODE not set' });
  }
  const given = request.headers.get('X-Team-Code') ?? '';
  if (!given || !(await sameSecret(given, expected))) {
    return json(401, { success: false, error: 'Team access code missing or incorrect' });
  }
  return null;
}
