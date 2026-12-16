import { createHmac } from 'node:crypto';
import { cleanSource } from '../shared/attribution.ts';
const names=new Set(['page_view','contact_click','form_start','booking_click']);
const reply=(status:number)=>new Response(null,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
  if(process.env.PORTFOLIO_ANALYTICS!=='on')return reply(204);
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY,salt=process.env.LEAD_HASH_SALT;
  if(!url||!key||!salt||salt.length<32)return reply(503);
  try{
    if(request.headers.get('origin')!==new URL(request.url).origin)return reply(403);
    if(!request.headers.get('content-type')?.includes('application/json'))return reply(415);
    if(Number(request.headers.get('content-length')||0)>1500)return reply(413);
    const text=await request.text();if(text.length>1500)return reply(413);
    const input=JSON.parse(text) as Record<string,unknown>;
    if(!input||typeof input.event!=='string'||!names.has(input.event)||typeof input.source_path!=='string')return reply(400);
    const root=new URL(url);if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(root.origin))return reply(503);
    const ip=(request.headers.get('x-vercel-forwarded-for')||request.headers.get('x-forwarded-for')||'unknown').split(',')[0].trim();
    const fingerprint=createHmac('sha256',salt).update('analytics:'+ip).digest('hex');
    const headers={apikey:key,'Content-Type':'application/json'};
    const claim=await fetch(root.origin+'/rest/v1/rpc/claim_portfolio_lead_slot',{method:'POST',headers,body:JSON.stringify({p_fingerprint:fingerprint,p_limit:30}),signal:AbortSignal.timeout(5000)});
    if(!claim.ok)return reply(503);if(await claim.json()!==true)return reply(429);
    const inserted=await fetch(root.origin+'/rest/v1/portfolio_events',{method:'POST',headers,body:JSON.stringify({event:input.event,source_path:cleanSource(input.source_path)}),signal:AbortSignal.timeout(5000)});
    return reply(inserted.ok?204:503);
  }catch{return reply(503);}
}
