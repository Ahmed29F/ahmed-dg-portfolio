// Supabase Edge Function: admin-workspace
// Authenticated delivery of the isolated Admin Studio workspace bundle.
// NEVER serves HTML/JS to anonymous visitors, non-owners, or pre-MFA (aal1) sessions.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://ahmed29f.github.io',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  'X-Content-Type-Options': 'nosniff',
};

function decodeJwtAal(authHeader: string): string {
  try {
    const part = authHeader.replace(/^Bearer\s+/i, '').split('.')[1] || '';
    const json = JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/')));
    return String(json.aal || 'aal1');
  } catch (_) {
    return 'aal1';
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS_HEADERS });
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });

  const supaUrl = Deno.env.get('SUPABASE_URL') || '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';
  const authHeader = req.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    return Response.json({ ok: false, error: 'UNAUTHORIZED' }, { status: 401, headers: CORS_HEADERS });
  }

  const userClient = createClient(supaUrl, anonKey, { global: { headers: { Authorization: authHeader } } });
  const { data: userData, error: userErr } = await userClient.auth.getUser();
  if (userErr || !userData?.user) {
    return Response.json({ ok: false, error: 'UNAUTHORIZED' }, { status: 401, headers: CORS_HEADERS });
  }

  const admin = createClient(supaUrl, serviceKey);
  const { data: profile } = await admin
    .from('dg_profiles')
    .select('role')
    .eq('user_id', userData.user.id)
    .maybeSingle();

  if (!profile || profile.role !== 'owner') {
    return Response.json({ ok: false, error: 'OWNER_ONLY' }, { status: 403, headers: CORS_HEADERS });
  }

  if (decodeJwtAal(authHeader) !== 'aal2') {
    return Response.json({ ok: false, error: 'AAL2_REQUIRED' }, { status: 403, headers: CORS_HEADERS });
  }

  const { data: fileBlob, error: dlErr } = await admin.storage
    .from('dg-admin-private')
    .download('workspace-bundle.json');

  if (dlErr || !fileBlob) {
    return Response.json({ ok: false, error: 'BUNDLE_NOT_FOUND' }, { status: 404, headers: CORS_HEADERS });
  }

  const rawText = await fileBlob.text();
  const parsed = JSON.parse(rawText);
  return Response.json(
    {
      ok: true,
      version: parsed.version || 'v8.4',
      sha256: parsed.sha256,
      style: parsed.style || '',
      html: parsed.html || '',
      script: parsed.script || '',
    },
    { status: 200, headers: CORS_HEADERS }
  );
});
