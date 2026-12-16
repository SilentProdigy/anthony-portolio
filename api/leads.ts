import { createHmac } from 'node:crypto';

// Vercel Node.js Function. Runs only on the server: never import into src/.
// The current Supabase sb_secret_* key belongs in SUPABASE_SECRET_KEY.
import { ALLOWED_SERVICES } from '../shared/services.ts';
import { parseQualification, qualificationSummary, legacyService, isSubmissionId } from '../shared/qualification.ts';
import { syncGhl } from '../server/ghl.ts';
import { cleanSource } from '../shared/attribution.ts';
const ALLOWED_SOLUTIONS = new Set<string>(ALLOWED_SERVICES);

type LeadPayload = {
  name: string;
  email: string;
  company: string | null;
  solution: string;
  message: string;
  source_path: string;
  consent_to_contact: true;
};

function response(body: Record<string, unknown>, status: number) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function escaped(value: string) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char] as string));
}

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max + 1) : '';
}

function validate(raw: unknown): { lead?: LeadPayload; error?: string; honeypot?: boolean } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { error: 'Invalid form data.' };
  const input = raw as Record<string, unknown>;
  if (clean(input.website, 200)) return { honeypot: true };
  const name = clean(input.name, 100);
  const email = clean(input.email, 160).toLowerCase();
  const company = clean(input.company, 200);
  const solution = clean(input.solution, 70);
  const message = clean(input.message, 3000);
  const source_path = clean(input.source_path, 350) || '/';
  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)) return { error: 'Please enter a valid name.' };
  if (email.length < 5 || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
  if (company.length > 200) return { error: 'Company or website is too long.' };
  if (!ALLOWED_SOLUTIONS.has(solution)) return { error: 'Please choose a solution.' };
  if (message.length < 10 || message.length > 3000) return { error: 'Project details should be 10–3000 characters.' };
  if (input.consent !== true) return { error: 'Please confirm you agree to be contacted about this inquiry.' };
  if (source_path.length > 350 || !source_path.startsWith('/') || source_path.startsWith('//')) return { error: 'Invalid source page.' };
  return { lead: { name, email, company: company || null, solution, message, source_path: cleanSource(source_path), consent_to_contact: true } };
}

function serviceHeaders() {
  return {
    apikey: process.env.SUPABASE_SECRET_KEY as string,
    'Content-Type': 'application/json',
  };
}

async function dbRequest(endpoint: string, method: string, body: unknown, prefer?: string) {
  const root = new URL(process.env.SUPABASE_URL as string);
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(root.origin)) throw Error('Invalid Supabase URL');
  const headers: Record<string, string> = serviceHeaders();
  if (prefer) headers.Prefer = prefer;
  return fetch(root.origin + '/rest/v1/' + endpoint, {
    method, headers, body: JSON.stringify(body), signal: AbortSignal.timeout(9000),
  });
}

async function sendEmail(payload: Record<string, unknown>, idempotencyKey: string) {
  const result = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Idempotency-Key': idempotencyKey,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(9000),
  });
  if (!result.ok) {
    console.error('Resend request failed, status:', result.status);
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  // Email is optional: leads must still be saved when the owner has no verified domain.
  // 'testing' only sends to the email address registered with the Resend account.
  const emailMode = (process.env.RESEND_MODE || 'off').toLowerCase();
  if (!['off', 'testing', 'verified'].includes(emailMode)) {
    console.error('Invalid RESEND_MODE configuration.');
    return response({ error: 'Inquiry submission is temporarily unavailable. Please try again later.' }, 503);
  }
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY || !process.env.LEAD_HASH_SALT ||
      process.env.LEAD_HASH_SALT.length < 32) {
    console.error('Lead capture is missing required Supabase configuration.');
    return response({ error: 'Inquiry submission is temporarily unavailable. Please try again later.' }, 503);
  }
  if (emailMode !== 'off' && (!process.env.RESEND_API_KEY || !process.env.LEAD_NOTIFICATION_EMAIL ||
      (emailMode === 'verified' && !process.env.RESEND_FROM_EMAIL))) {
    console.error('Resend is enabled but email settings are incomplete.');
    return response({ error: 'Inquiry submission is temporarily unavailable. Please try again later.' }, 503);
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  const allowedHosts = (process.env.TURNSTILE_HOSTNAMES || '').split(',').map(host => host.trim().toLowerCase()).filter(Boolean);
  if ((process.env.VERCEL_ENV === 'production' || turnstileSecret) && (!turnstileSecret || !allowedHosts.length)) {
    console.error('Turnstile configuration missing.');
    return response({ error: 'Inquiry verification is temporarily unavailable.' }, 503);
  }
  const origin = request.headers.get('origin');
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) return response({ error: 'Invalid request origin.' }, 403);
    } catch {
      return response({ error: 'Invalid request origin.' }, 403);
    }
  }

  if (!(request.headers.get('content-type') || '').includes('application/json')) {
    return response({ error: 'Please submit the form as JSON.' }, 415);
  }
  if (Number(request.headers.get('content-length') || 0) > 12000) {
    return response({ error: 'Your message is too large.' }, 413);
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > 12000) return response({ error: 'Your message is too large.' }, 413);
    raw = JSON.parse(text);
  } catch {
    return response({ error: 'Invalid submission data.' }, 400);
  }

  const parsed = validate(raw);
  if (parsed.honeypot) return response({ ok: true, message: 'Inquiry received.' }, 200);
  if (!parsed.lead) return response({ error: parsed.error || 'Invalid submission.' }, 400);
  const lead = parsed.lead;
  const input = raw as Record<string, unknown>;
  const qualification = parseQualification(input);
  if (!qualification || (input.services !== undefined && !qualification.services.length)) return response({error:'Please choose valid services and project preferences.'},400);
  if (input.submission_id !== undefined && !isSubmissionId(input.submission_id)) return response({error:'Invalid submission reference.'},400);
  const enhanced = input.services !== undefined;
  if (enhanced && lead.message.length > 2500) return response({error:'Project details must be 2500 characters or fewer.'},400);
  if (enhanced) lead.solution = legacyService(qualification.services);
  const summary = enhanced ? qualificationSummary(qualification) : '';
  const structured = process.env.LEAD_STORAGE_MODE === 'structured';
  if (process.env.GHL_MODE === 'on' && !structured) console.error('HighLevel requires structured lead storage; sync skipped.');
  const digest = isSubmissionId(input.submission_id) ? createHmac('sha256',process.env.LEAD_HASH_SALT).update(JSON.stringify([input.submission_id,lead,qualification])).digest('hex') : null;
  const retryId = digest ? [digest.slice(0,8),digest.slice(8,12),'4'+digest.slice(13,16),'8'+digest.slice(17,20),digest.slice(20,32)].join('-') : null;
  if (turnstileSecret) {
    const token = clean((raw as Record<string, unknown>).turnstile_token, 2048);
    if (!token || token.length > 2048) return response({ error: 'Please complete the security verification.' }, 400);
    try {
      const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: turnstileSecret, response: token }), signal: AbortSignal.timeout(6000),
      });
      if (!check.ok) throw Error('Verification unavailable');
      const verified = await check.json() as { success?: boolean; hostname?: string; action?: string };
      if (!verified.success || verified.action !== 'portfolio_inquiry' || !allowedHosts.includes((verified.hostname || '').toLowerCase()) || verified.hostname?.toLowerCase() !== new URL(request.url).hostname.toLowerCase()) {
        return response({ error: 'Security verification failed. Please try again.' }, 400);
      }
    } catch {
      return response({ error: 'Security verification is temporarily unavailable. Please try again.' }, 503);
    }
  }

  // The original IP is not written to the database. Only a salted digest is used for rate limiting.
  const ip = (request.headers.get('x-vercel-forwarded-for') ||
    request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const fingerprint = createHmac('sha256', process.env.LEAD_HASH_SALT)
    .update(ip).digest('hex');

  try {
    const claim = await dbRequest('rpc/claim_portfolio_lead_slot', 'POST', {
      p_fingerprint: fingerprint, p_limit: 5,
    });
    if (!claim.ok) {
      console.error('Supabase rate-limit RPC failed, status:', claim.status);
      return response({ error: 'Unable to process the inquiry. Please try again later.' }, 503);
    }
    if ((await claim.json()) !== true) {
      return response({ error: 'Too many inquiries from this connection. Please try again in an hour.' }, 429);
    }

    // The existing UUID primary key provides atomic retry deduplication without a migration.
    const row = {...lead, ...(retryId ? {id:retryId}:{}), ...(structured ? {services:qualification.services,budget:qualification.budget,timeline:qualification.timeline,project_type:qualification.project_type,crm_status:'pending'} : enhanced ? {message:summary+'\n\n'+lead.message}: {})};
    const inserted = await dbRequest('portfolio_leads?select=id'+(retryId?'&on_conflict=id':''), 'POST', row, retryId?'resolution=ignore-duplicates,return=representation':'return=representation');
    if (!inserted.ok) {
      console.error('Supabase lead insert failed, status:', inserted.status);
      return response({ error: 'Unable to save the inquiry. Please try again later.' }, 503);
    }
    const rows = await inserted.json() as { id?: string }[];
    if (retryId && Array.isArray(rows) && rows.length===0) return response({ok:true,message:'Your inquiry has already been received.',reference:retryId},200);
    const id = rows[0]?.id;
    if (!id) throw Error('Supabase insert returned no lead id');

    const safeName = escaped(lead.name);
    const safeEmail = escaped(lead.email);
    const safeMessage = escaped(summary ? summary+'\n\n'+lead.message : lead.message).replace(/\n/g, '<br>');
    const safeCompany = escaped(lead.company || 'Not supplied');
    const safeSolution = escaped(lead.solution);
    const safeSource = escaped(lead.source_path);
    const sender = emailMode === 'testing' ? 'onboarding@resend.dev' : (process.env.RESEND_FROM_EMAIL as string);
    const recipient = process.env.LEAD_NOTIFICATION_EMAIL as string;
    const base = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1c2b4a;line-height:1.65">`;

    const [notify, acknowledge, crm] = await Promise.allSettled([
      emailMode === 'off' ? Promise.resolve(null) : sendEmail({
        from: sender,
        to: [recipient],
        ...(emailMode === 'verified' ? { reply_to: lead.email } : {}),
        subject: `New website inquiry: ${lead.solution}`,
        html: `${base}<h2>New consultation inquiry</h2><p><b>Name:</b> ${safeName}<br><b>Email:</b> ${safeEmail}<br><b>Company / website:</b> ${safeCompany}<br><b>Solution:</b> ${safeSolution}<br><b>Source:</b> ${safeSource}</p><h3>Project details</h3><p>${safeMessage}</p><p>Lead reference: ${escaped(id)}</p></body></html>`,
        text: `New website inquiry\nName: ${lead.name}\nEmail: ${lead.email}\nCompany: ${lead.company || 'Not supplied'}\nSolution: ${lead.solution}\nSource: ${lead.source_path}\n\n${summary}\n\n${lead.message}\n\nLead ID: ${id}`,
      }, `portfolio-lead-${id}-notify`),
      emailMode === 'verified' ? sendEmail({
        from: sender,
        to: [lead.email],
        reply_to: recipient,
        subject: 'Thanks for your inquiry — Anthony Mark Lopez',
        html: `${base}<p>Hi ${safeName},</p><p>Thanks for reaching out about <strong>${safeSolution}</strong>. I've received your project details and will review them.</p><p>I'll reply to this email when I have an update.</p><p>Best,<br>Anthony Mark Lopez</p></body></html>`,
        text: `Hi ${lead.name},\n\nThanks for reaching out about ${lead.solution}. I've received your project details and will review them.\n\nBest,\nAnthony Mark Lopez`,
      }, `portfolio-lead-${id}-ack`) : Promise.resolve(null),
      structured ? syncGhl(lead) : Promise.resolve('skipped' as const),
    ]);

    const notificationStatus = emailMode === 'off' ? 'skipped' :
      notify.status === 'fulfilled' && notify.value ? 'sent' : 'failed';
    const acknowledgementStatus = emailMode !== 'verified' ? 'skipped' :
      acknowledge.status === 'fulfilled' && acknowledge.value ? 'sent' : 'failed';

    // Lead remains saved even if an email provider is temporarily unavailable.
    try {
      const updated = await dbRequest(`portfolio_leads?id=eq.${encodeURIComponent(id)}`, 'PATCH', {
        notification_status: notificationStatus,
        acknowledgement_status: acknowledgementStatus,
        ...(structured ? {crm_status:crm.status==='fulfilled'?crm.value:'failed'} : {}),
      }, 'return=minimal');
      if (!updated.ok) console.error('Failed to update lead notification status:', updated.status);
    } catch {
      console.error('Failed to update lead notification status.');
    }

    if (notificationStatus === 'failed' || acknowledgementStatus === 'failed') {
      console.error('Lead saved; one or more Resend notifications failed. Lead ID:', id);
    }
    return response({ ok: true, message: 'Thanks! Your inquiry was submitted successfully.', reference: id }, 201);
  } catch (error) {
    console.error('Lead capture request failed:', error instanceof Error ? error.message : 'Unknown error');
    return response({ error: 'The inquiry could not be completed. Please try again later.' }, 503);
  }
}
