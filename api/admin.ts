import { createHmac } from 'node:crypto';
import { adminDb, dbRoot } from '../server/adminDb.ts';
import { isCmsKey, isStage, isUuid, validDate, legacyStage } from '../shared/admin.ts';
const COOKIE='portfolio_admin';
const configured=()=>process.env.PORTFOLIO_ADMIN==='on'&&isUuid(process.env.ADMIN_OWNER_ID)&&!!process.env.SUPABASE_PUBLISHABLE_KEY&&!!process.env.SUPABASE_SECRET_KEY&&!!process.env.SUPABASE_URL&&(process.env.LEAD_HASH_SALT||'').length>=32;
const cookie=(token:string,age:number)=>COOKIE+'='+token+'; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age='+age;
function reply(data:unknown,status=200,setCookie?:string){return Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...(setCookie?{'Set-Cookie':setCookie}:{})}});}
function tokenOf(req:Request){const token=(req.headers.get('cookie')||'').split(';').map(v=>v.trim()).find(v=>v.startsWith(COOKIE+'='))?.slice(COOKIE.length+1)||'';return /^[\w.-]{20,3800}$/.test(token)?token:'';}
async function auth(path:string,method:string,body?:unknown,token?:string){
  return fetch(dbRoot()+'/auth/v1/'+path,{method,headers:{apikey:process.env.SUPABASE_PUBLISHABLE_KEY||'','Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)}),signal:AbortSignal.timeout(8000)});
}
async function owner(token:string){if(!token)return false;const r=await auth('user','GET',undefined,token);if(!r.ok)return false;const user=await r.json() as {id?:string};return user.id===process.env.ADMIN_OWNER_ID;}
const bounded=(value:unknown,max:number)=>typeof value==='string'?value.trim().slice(0,max+1):'';
const leadFields='id,created_at,name,email,company,solution,message,source_path,status,pipeline_stage,services,budget,timeline,project_type,notification_status,acknowledgement_status,crm_status';
export async function POST(req:Request){
  if(!configured())return reply({error:'Admin access is not configured.'},503);
  if(req.headers.get('origin')!==new URL(req.url).origin)return reply({error:'Invalid origin.'},403);
  if(!req.headers.get('content-type')?.includes('application/json'))return reply({error:'Invalid content type.'},415);
  if(Number(req.headers.get('content-length')||0)>12000)return reply({error:'Request too large.'},413);
  let input:Record<string,unknown>;
  try{const raw=await req.text();if(raw.length>12000)return reply({error:'Request too large.'},413);input=JSON.parse(raw);if(!input||typeof input!=='object'||Array.isArray(input))throw Error();}catch{return reply({error:'Invalid request.'},400);}
  const action=input.action;
  try{
    if(action==='login'){
      const email=bounded(input.email,160),password=typeof input.password==='string'?input.password:'';
      if(!email||email.length>160||!password||password.length>1024)return reply({error:'Invalid credentials.'},400);
      const ip=(req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-forwarded-for')||'unknown').split(',')[0].trim();
      const fingerprint=createHmac('sha256',process.env.LEAD_HASH_SALT!).update('admin-login:'+ip).digest('hex');
      if(await adminDb('rpc/claim_portfolio_lead_slot','POST',{p_fingerprint:fingerprint,p_limit:8})!==true)return reply({error:'Too many attempts. Try again later.'},429);
      const r=await auth('token?grant_type=password','POST',{email,password});
      if(!r.ok)return reply({error:'Invalid credentials.'},401);
      const data=await r.json() as {access_token?:string;expires_in?:number;user?:{id?:string}};
      if(data.user?.id!==process.env.ADMIN_OWNER_ID||!data.access_token||!/^[\w.-]{20,3800}$/.test(data.access_token)||!await owner(data.access_token))return reply({error:'Invalid credentials.'},401);
      const age=Math.max(1,Math.min(3600,Number(data.expires_in)||3600));
      return reply({ok:true},200,cookie(data.access_token,Math.floor(age)));
    }
    const token=tokenOf(req);
    if(action==='logout'){
      if(token){try{await auth('logout?scope=local','POST',undefined,token);}catch{/* clear cookie regardless */}}
      return reply({ok:true},200,cookie('',0));
    }
    if(!await owner(token))return reply({error:'Sign in as the authorized owner.'},401,cookie('',0));
    if(action==='session')return reply({ok:true});
    if(action==='dashboard')return reply({data:await adminDb('rpc/portfolio_admin_summary','POST',{})});
    if(action==='leads'){
      const page=typeof input.page==='number'&&Number.isInteger(input.page)?Math.max(0,Math.min(10000,input.page)):0;
      const params=new URLSearchParams({select:leadFields,order:'created_at.desc,id.desc',limit:'51',offset:String(page*50)});
      if(isStage(input.stage))params.set('pipeline_stage','eq.'+input.stage);
      const rows=await adminDb('portfolio_leads?'+params) as unknown[];
      return reply({data:rows.slice(0,50),hasMore:rows.length>50});
    }
    if(action==='lead'){
      if(!isUuid(input.id))return reply({error:'Invalid lead.'},400);
      const id=input.id;
      const rows=await adminDb('portfolio_leads?select='+leadFields+'&id=eq.'+id) as unknown[];
      if(!rows.length)return reply({error:'Lead not found.'},404);
      const [notes,activity,tasks]=await Promise.all([adminDb('portfolio_lead_notes?lead_id=eq.'+id+'&order=created_at.desc&limit=100'),adminDb('portfolio_lead_activity?lead_id=eq.'+id+'&order=created_at.desc&limit=100'),adminDb('portfolio_tasks?lead_id=eq.'+id+'&order=due_date.asc&limit=100')]);
      return reply({data:{lead:rows[0],notes,activity,tasks}});
    }
    if(action==='stage'){
      if(!isUuid(input.id)||!isStage(input.stage))return reply({error:'Invalid pipeline update.'},400);
      const rows=await adminDb('portfolio_leads?id=eq.'+input.id,'PATCH',{pipeline_stage:input.stage,status:legacyStage(input.stage)},'return=representation') as unknown[];
      if(!rows.length)return reply({error:'Lead not found.'},404);
      return reply({ok:true});
    }
    if(action==='note'){
      const note=bounded(input.note,2000);
      if(!isUuid(input.id)||!note||note.length>2000)return reply({error:'Enter a note (1–2000 characters).'},400);
      await adminDb('portfolio_lead_notes','POST',{lead_id:input.id,note},'return=minimal');return reply({ok:true});
    }
    if(action==='tasks')return reply({data:await adminDb('portfolio_tasks?select=id,lead_id,title,due_date,done,created_at&order=done.asc,due_date.asc&limit=200')});
    if(action==='task_create'){
      const title=bounded(input.title,200);
      if(!title||title.length>200||!validDate(input.due_date)||(input.lead_id!==null&&!isUuid(input.lead_id)))return reply({error:'Enter a title and valid due date.'},400);
      await adminDb('portfolio_tasks','POST',{title,due_date:input.due_date,lead_id:input.lead_id},'return=minimal');return reply({ok:true});
    }
    if(action==='task_toggle'){
      if(!isUuid(input.id)||typeof input.done!=='boolean')return reply({error:'Invalid task.'},400);
      const rows=await adminDb('portfolio_tasks?id=eq.'+input.id,'PATCH',{done:input.done},'return=representation') as unknown[];
      if(!rows.length)return reply({error:'Task not found.'},404);return reply({ok:true});
    }
    if(action==='cms_list')return reply({data:await adminDb('portfolio_cms?select=key,draft_text,published_text,updated_at&limit=200')});
    if(action==='cms_save'||action==='cms_publish'||action==='cms_reset'){
      if(!isCmsKey(input.key))return reply({error:'Unknown content field.'},400);
      const value=bounded(input.text,2000);
      if(action!=='cms_reset'&&(!value||value.length>2000))return reply({error:'Enter content (1–2000 characters).'},400);
      const row={key:input.key,updated_at:new Date().toISOString(),...(action==='cms_reset'?{draft_text:null,published_text:null}:action==='cms_publish'?{draft_text:value,published_text:value}:{draft_text:value})};
      await adminDb('portfolio_cms?on_conflict=key','POST',row,'resolution=merge-duplicates,return=minimal');
      return reply({ok:true});
    }
    if(action==='settings')return reply({data:{structured:process.env.LEAD_STORAGE_MODE==='structured',analytics:process.env.PORTFOLIO_ANALYTICS==='on',crm:process.env.GHL_MODE==='on',email:process.env.RESEND_MODE||'off',turnstile:!!process.env.TURNSTILE_SECRET_KEY,cms:process.env.PORTFOLIO_CMS==='on'}});
    return reply({error:'Unknown operation.'},400);
  }catch{return reply({error:'Operation failed. Check the portfolio database and configuration.'},503);}
}
