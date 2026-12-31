// Supabase Edge Function: dispatch-staging
// Authenticated, role-checked staging workflow_dispatch with CORS & HMAC callback verification.
// Never accepts client-supplied repository, branch, or arbitrary commands.

import { createClient } from 'jsr:@supabase/supabase-js@2';

const ALLOWLIST_REPO = 'Ahmed29F/ahmed-dg-portfolio';
const ALLOWLIST_WORKFLOW = 'staging-validate.yml';
const ALLOWLIST_REF = Deno.env.get('STAGING_REF_BRANCH') || 'staging/v4-preview';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-dg-signature',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

async function hmacHex(secret: string, body: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
  }

  const supaUrl = Deno.env.get('SUPABASE_URL') || '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const callbackSecret = Deno.env.get('CALLBACK_SECRET') || '';
  const ghToken = Deno.env.get('GITHUB_DISPATCH_TOKEN') || '';
  const rawBody = await req.text();

  // Signed callback route from GitHub Actions staging-validate.yml
  const sigHeader = req.headers.get('x-dg-signature');
  if (sigHeader) {
    if (!callbackSecret) return new Response('Callback not configured', { status: 503, headers: CORS_HEADERS });
    const expected = await hmacHex(callbackSecret, rawBody);
    if (sigHeader !== expected) return new Response('Invalid signature', { status: 401, headers: CORS_HEADERS });
    const payload = JSON.parse(rawBody);
    const admin = createClient(supaUrl, serviceKey);
    await admin
      .from('dg_releases')
      .update({
        status: payload.status === 'succeeded' ? 'succeeded' : 'failed',
        artifact_digest: payload.artifact_digest || null,
        git_sha: payload.git_sha || null,
      })
      .eq('id', payload.release_id);
    return Response.json({ ok: true, updated: payload.release_id }, { headers: CORS_HEADERS });
  }

  // Authenticated owner/deployer dispatch request
  const authHeader = req.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    return new Response('Unauthorized', { status: 401, headers: CORS_HEADERS });
  }
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';
  const userClient = createClient(supaUrl, anonKey, { global: { headers: { Authorization: authHeader } } });
  const { data: userData, error: userErr } = await userClient.auth.getUser();
  if (userErr || !userData?.user) {
    return new Response('Unauthorized', { status: 401, headers: CORS_HEADERS });
  }

  const admin = createClient(supaUrl, serviceKey);
  const { data: profile } = await admin.from('dg_profiles').select('role').eq('user_id', userData.user.id).maybeSingle();
  if (!profile || !['owner', 'deployer'].includes(profile.role)) {
    return new Response('Forbidden', { status: 403, headers: CORS_HEADERS });
  }

  const body = rawBody ? JSON.parse(rawBody) : {};
  const locales = Array.isArray(body.locales) ? body.locales.filter((l: string) => l === 'ar' || l === 'en') : ['ar', 'en'];
  const { data: release, error: relErr } = await admin
    .from('dg_releases')
    .insert({ target_env: 'staging', locales_included: locales, status: 'pending', created_by: userData.user.id })
    .select('id')
    .single();
  if (relErr || !release) {
    return Response.json({ ok: false, error: 'Failed to create release' }, { status: 500, headers: CORS_HEADERS });
  }

  if (!ghToken) {
    await admin.from('dg_releases').update({ status: 'failed' }).eq('id', release.id);
    return Response.json(
      { ok: false, release_id: release.id, status: 'BLOCKED', reason: 'GITHUB_DISPATCH_TOKEN secret not configured' },
      { status: 503, headers: CORS_HEADERS }
    );
  }

  const ghRes = await fetch(`https://api.github.com/repos/${ALLOWLIST_REPO}/actions/workflows/${ALLOWLIST_WORKFLOW}/dispatches`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${ghToken}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ref: ALLOWLIST_REF,
      inputs: { release_id: String(release.id), locales: locales.join(',') },
    }),
  });

  await admin.from('dg_releases').update({ status: ghRes.ok ? 'dispatched' : 'failed' }).eq('id', release.id);
  return Response.json(
    { ok: ghRes.ok, release_id: release.id, status: ghRes.ok ? 'dispatched' : 'failed', http: ghRes.status },
    { status: ghRes.ok ? 202 : 502, headers: CORS_HEADERS }
  );
});
