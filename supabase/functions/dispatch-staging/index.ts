// Supabase Edge Function: dispatch-staging (v2)
// Complete release pipeline:
//   POST (owner/deployer JWT) -> seals approved immutable snapshot + SHA-256 into dg_releases -> workflow_dispatch
//   GET ?release_id=... (HMAC x-dg-signature) -> serves exact immutable snapshot to GitHub Actions (no service_role needed)
//   POST (HMAC x-dg-signature + x-dg-timestamp) -> authenticated callback updates dg_releases status & run ID

import { createClient } from 'jsr:@supabase/supabase-js@2';

const ALLOWLIST_REPO = 'Ahmed29F/ahmed-dg-portfolio';
const ALLOWLIST_TARGETS: Record<string, { workflow: string; ref: string }> = {
  staging: { workflow: 'staging-validate.yml', ref: Deno.env.get('STAGING_REF_BRANCH') || 'staging/live-preview' },
  production: { workflow: 'deploy.yml', ref: 'main' },
};
const MAX_CLOCK_SKEW_SEC = 600;

function decodeJwtAal(authHeader: string): string {
  try {
    const part = authHeader.replace(/^Bearer\s+/i, '').split('.')[1] || '';
    const json = JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/')));
    return String(json.aal || 'aal1');
  } catch (_) {
    return 'aal1';
  }
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-dg-signature, x-dg-timestamp',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function hmacHex(secret: string, body: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEq(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function buildApprovedSnapshot(admin: ReturnType<typeof createClient>) {
  const [entRes, trRes, ptrRes, catRes, projCatRes, offRes, cmpRes, colRes, brandRes, settingsRes, mediaRes, seoRes] = await Promise.all([
    admin.from('dg_entities').select('id,legacy_id,entity_kind,site_category,category_id,platform,is_concept,factual_proof,live_url,archived').order('created_at', { ascending: true }),
    admin.from('dg_entity_translations').select('entity_id,locale,revision,state,slug,title,short_name,description,hero,body,faq,alt_text,cta_text,whatsapp_template'),
    admin.from('dg_locale_live_pointers').select('entity_id,locale,published_revision,parent_hash'),
    admin.from('dg_categories').select('id,parent_id,slug,title_ar,title_en,sort_order').order('sort_order', { ascending: true }),
    admin.from('dg_project_categories').select('entity_id,category_id'),
    admin.from('dg_offer_terms').select('entity_id,locale,mode,currency,minor_units,approved').eq('approved', true),
    admin.from('dg_campaigns').select('locale,campaign_key,channel,cta_text,terms_summary,active').eq('active', true),
    admin.from('dg_locale_collections').select('locale,collection_key,entity_ids,visible,sort_order'),
    admin.from('dg_brand_settings').select('brand_name,whatsapp_e164,email_public').eq('id', 'primary').maybeSingle(),
    admin.from('dg_site_settings').select('*').eq('id', 'default').maybeSingle(),
    admin.from('dg_media_assets').select('id,storage_path,public_url,kind,mime_type,width,height,byte_size,alt_ar,alt_en,rights_note,usage_refs'),
    admin.from('dg_search_briefs').select('entity_id,locale,primary_intent,canonical_path,seo_title,seo_description,indexable'),
  ]);

  const entities = entRes.data || [];
  const translations = trRes.data || [];
  const pointers = ptrRes.data || [];
  const categories = catRes.data || [];
  const projCats = projCatRes.data || [];
  const offers = offRes.data || [];
  const campaigns = cmpRes.data || [];
  const collections = colRes.data || [];
  const brand = brandRes.data || { brand_name: 'AHMED DG', whatsapp_e164: '966507432678', email_public: 'ahmed.fathi.smaili2009@gmail.com' };
  const siteSettings = settingsRes.data || null;
  const mediaAssets = mediaRes.data || [];
  const seoBriefs = seoRes.data || [];

  const trMap = new Map(translations.map((t: Record<string, unknown>) => [`${t.entity_id}:${t.locale}:${t.revision}`, t]));
  const ptrMap = new Map(pointers.map((p: Record<string, unknown>) => [`${p.entity_id}:${p.locale}`, p]));
  const pcMap = new Map<string, string[]>();
  for (const pc of projCats as Array<{ entity_id: string; category_id: string }>) {
    if (!pcMap.has(pc.entity_id)) pcMap.set(pc.entity_id, []);
    pcMap.get(pc.entity_id)!.push(pc.category_id);
  }

  // Build anti-resurrection deleted/archived project ID list
  const deletedSet = new Set<string>();
  const storedDeleted = Array.isArray(siteSettings?.deleted_legacy_ids) ? siteSettings.deleted_legacy_ids : [];
  for (const id of storedDeleted) {
    if (typeof id === 'string' && id.trim()) deletedSet.add(id.trim());
  }

  const activeEntities = [];
  for (const e of entities as Array<Record<string, unknown>>) {
    const proof = (e.factual_proof || {}) as Record<string, unknown>;
    const isRemoved = Boolean(e.archived) || Boolean(proof.trashed);
    if (isRemoved) {
      if (typeof e.legacy_id === 'string' && e.legacy_id.trim()) deletedSet.add(e.legacy_id.trim());
      if (typeof e.id === 'string' && e.id.trim()) deletedSet.add(e.id.trim());
      continue;
    }
    const arPtr = ptrMap.get(`${e.id}:ar`) as Record<string, unknown> | undefined;
    const enPtr = ptrMap.get(`${e.id}:en`) as Record<string, unknown> | undefined;
    const catIds = pcMap.get(String(e.id)) || (e.category_id ? [String(e.category_id)] : []);
    activeEntities.push({
      ...e,
      category_ids: catIds,
      ar: arPtr ? trMap.get(`${e.id}:ar:${arPtr.published_revision}`) || null : null,
      en: enPtr ? trMap.get(`${e.id}:en:${enPtr.published_revision}`) || null : null,
    });
  }

  const deletedProjectIds = Array.from(deletedSet);

  const payload = {
    schema: 'ahmed-dg-v85-snapshot',
    brand,
    siteSettings,
    categories,
    collections,
    campaigns,
    offers,
    mediaAssets,
    seoBriefs,
    deletedProjectIds,
    entities: activeEntities,
  };
  const digest = await sha256Hex(JSON.stringify(payload));
  return { payload, digest };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS_HEADERS });

  const supaUrl = Deno.env.get('SUPABASE_URL') || '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';
  const callbackSecret = Deno.env.get('CALLBACK_SECRET') || '';
  const ghToken = Deno.env.get('GITHUB_DISPATCH_TOKEN') || '';
  const admin = createClient(supaUrl, serviceKey);

  // 1) Signed GET: GitHub Actions downloads the exact approved immutable snapshot
  if (req.method === 'GET') {
    const url = new URL(req.url);
    const releaseId = url.searchParams.get('release_id') || '';
    const sig = req.headers.get('x-dg-signature') || '';
    if (!releaseId || !sig || !callbackSecret) {
      return new Response('Unauthorized', { status: 401, headers: CORS_HEADERS });
    }
    const expected = await hmacHex(callbackSecret, releaseId);
    if (!timingSafeEq(sig, expected)) {
      return new Response('Invalid signature', { status: 401, headers: CORS_HEADERS });
    }
    const { data: rel, error } = await admin
      .from('dg_releases')
      .select('id,snapshot_payload,snapshot_sha256,status')
      .eq('id', releaseId)
      .maybeSingle();
    if (error || !rel || !rel.snapshot_payload) {
      return new Response('Release snapshot not found', { status: 404, headers: CORS_HEADERS });
    }
    return Response.json(
      { release_id: rel.id, snapshot_sha256: rel.snapshot_sha256, snapshot_payload: rel.snapshot_payload },
      { headers: CORS_HEADERS }
    );
  }

  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
  }

  const rawBody = await req.text();

  // 2) Signed POST Callback from GitHub Actions
  const sigHeader = req.headers.get('x-dg-signature');
  if (sigHeader) {
    if (!callbackSecret) return new Response('Callback not configured', { status: 503, headers: CORS_HEADERS });
    const tsHeader = req.headers.get('x-dg-timestamp') || '';
    if (tsHeader) {
      const tsNum = Number(tsHeader);
      const nowSec = Math.floor(Date.now() / 1000);
      if (!Number.isFinite(tsNum) || Math.abs(nowSec - tsNum) > MAX_CLOCK_SKEW_SEC) {
        return new Response('Stale callback timestamp', { status: 401, headers: CORS_HEADERS });
      }
    }
    const signedPayload = tsHeader ? `${tsHeader}.${rawBody}` : rawBody;
    const expected = await hmacHex(callbackSecret, signedPayload);
    if (!timingSafeEq(sigHeader, expected)) {
      return new Response('Invalid signature', { status: 401, headers: CORS_HEADERS });
    }
    const payload = JSON.parse(rawBody);
    const { error } = await admin
      .from('dg_releases')
      .update({
        status: payload.status === 'succeeded' ? 'succeeded' : 'failed',
        artifact_digest: payload.artifact_digest || null,
        git_sha: payload.git_sha || null,
        github_run_id: payload.github_run_id || null,
        github_run_url: payload.github_run_url || null,
        callback_received_at: new Date().toISOString(),
        error_detail: payload.error_detail || null,
      })
      .eq('id', payload.release_id);
    if (error) return Response.json({ ok: false, error: error.message }, { status: 500, headers: CORS_HEADERS });
    return Response.json({ ok: true, updated: payload.release_id }, { headers: CORS_HEADERS });
  }

  // 3) Authenticated Admin Publish Request -> Seal Snapshot -> Dispatch Workflow
  const authHeader = req.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    return new Response('Unauthorized', { status: 401, headers: CORS_HEADERS });
  }
  const userClient = createClient(supaUrl, anonKey, { global: { headers: { Authorization: authHeader } } });
  const { data: userData, error: userErr } = await userClient.auth.getUser();
  if (userErr || !userData?.user) {
    return new Response('Unauthorized', { status: 401, headers: CORS_HEADERS });
  }
  const { data: profile } = await admin.from('dg_profiles').select('role').eq('user_id', userData.user.id).maybeSingle();
  if (!profile || profile.role !== 'owner') {
    return Response.json({ ok: false, error: 'OWNER_ONLY' }, { status: 403, headers: CORS_HEADERS });
  }
  const aalLevel = decodeJwtAal(authHeader);
  if (aalLevel !== 'aal2') {
    return Response.json({ ok: false, error: 'AAL2_REQUIRED' }, { status: 403, headers: CORS_HEADERS });
  }

  const body = rawBody ? JSON.parse(rawBody) : {};
  const targetEnv = body.target_env === 'production' ? 'production' : 'staging';
  const targetCfg = ALLOWLIST_TARGETS[targetEnv];
  const locales = Array.isArray(body.locales) ? body.locales.filter((l: string) => l === 'ar' || l === 'en') : ['ar', 'en'];
  const { payload: snapshotPayload, digest: snapshotSha256 } = await buildApprovedSnapshot(admin);

  // Prevent duplicate identical dispatch unless explicitly forced
  const { data: dup } = await admin
    .from('dg_releases')
    .select('id,status,snapshot_sha256')
    .eq('target_env', targetEnv)
    .eq('snapshot_sha256', snapshotSha256)
    .in('status', ['dispatched', 'succeeded'])
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (dup && body.force !== true) {
    return Response.json({ ok: true, deduplicated: true, release_id: dup.id, snapshot_sha256: snapshotSha256, status: dup.status }, { status: 200, headers: CORS_HEADERS });
  }

  const { data: release, error: relErr } = await admin
    .from('dg_releases')
    .insert({
      target_env: targetEnv,
      locales_included: locales,
      status: 'pending',
      snapshot_payload: snapshotPayload,
      snapshot_sha256: snapshotSha256,
      created_by: userData.user.id,
    })
    .select('id,snapshot_sha256')
    .single();

  if (relErr || !release) {
    return Response.json({ ok: false, error: relErr?.message || 'Failed to seal release' }, { status: 500, headers: CORS_HEADERS });
  }

  if (!ghToken) {
    await admin
      .from('dg_releases')
      .update({ status: 'awaiting_dispatch_secret', error_detail: 'GITHUB_DISPATCH_TOKEN secret not configured' })
      .eq('id', release.id);
    return Response.json(
      {
        ok: false,
        release_id: release.id,
        snapshot_sha256: release.snapshot_sha256,
        status: 'BLOCKED',
        reason: 'GITHUB_DISPATCH_TOKEN secret not configured',
      },
      { status: 503, headers: CORS_HEADERS }
    );
  }

  const ghRes = await fetch(`https://api.github.com/repos/${ALLOWLIST_REPO}/actions/workflows/${targetCfg.workflow}/dispatches`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${ghToken}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ref: targetCfg.ref,
      inputs: {
        release_id: String(release.id),
        snapshot_sha256: String(release.snapshot_sha256),
        locales: locales.join(','),
      },
    }),
  });

  await admin
    .from('dg_releases')
    .update({ status: ghRes.ok ? 'dispatched' : 'failed', error_detail: ghRes.ok ? null : `GitHub HTTP ${ghRes.status}` })
    .eq('id', release.id);

  return Response.json(
    {
      ok: ghRes.ok,
      release_id: release.id,
      snapshot_sha256: release.snapshot_sha256,
      target_env: targetEnv,
      target_ref: targetCfg.ref,
      status: ghRes.ok ? 'dispatched' : 'failed',
      http: ghRes.status,
    },
    { status: ghRes.ok ? 202 : 502, headers: CORS_HEADERS }
  );
});
