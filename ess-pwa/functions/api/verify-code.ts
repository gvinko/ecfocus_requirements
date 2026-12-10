/**
 * POST /api/verify-code
 *
 * Lets the unlock screen check a team access code against the server.
 * 204 = correct, 401 = wrong, 503 = TEAM_ACCESS_CODE not configured.
 */

import { requireTeamCode, type TeamAuthEnv } from './lib/teamAuth';

export const onRequestPost: PagesFunction<TeamAuthEnv> = async ({ request, env }) => {
  const denied = await requireTeamCode(request, env);
  return denied ?? new Response(null, { status: 204 });
};
