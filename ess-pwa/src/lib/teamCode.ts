// Team access code kept on this device after unlock; sent to the server on every /api call.
const KEY = 'echo_team_code';

export function getTeamCode(): string {
  try {
    return localStorage.getItem(KEY) ?? '';
  } catch {
    return '';
  }
}

export function setTeamCode(code: string): void {
  localStorage.setItem(KEY, code);
}

export function clearTeamCode(): void {
  localStorage.removeItem(KEY);
}

/**
 * Checks a code with the server.
 * 'offline' means it could not be checked; the server still checks it on every sync.
 */
export async function verifyTeamCode(code: string): Promise<'ok' | 'bad' | 'offline'> {
  if (!navigator.onLine) return 'offline';
  try {
    const res = await fetch('/api/verify-code', { method: 'POST', headers: { 'X-Team-Code': code } });
    if (res.status === 204) return 'ok';
    if (res.status === 401) return 'bad';
    return 'offline';
  } catch {
    return 'offline';
  }
}
