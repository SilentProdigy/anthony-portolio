import { useRef, useState, type FormEvent } from 'react';
import { Send, ArrowRight, CircleCheck } from 'lucide-react';
import { SERVICE_OPTIONS, BUDGETS, TIMELINES, PROJECT_TYPES, legacyService } from '../../shared/qualification.ts';
import { sourcePath, track } from '../lib/leadTracking';
import Turnstile from './Turnstile';
const EMAIL = 'lopez.anthonymark16@gmail.com';
export default function ContactForm() {
  const params = new URLSearchParams(window.location.search);
  const initial = params.get('interest') || params.get('solution') || '';
  const [selected,setSelected]=useState<string[]>(()=>SERVICE_OPTIONS.some(s=>s.value===initial)?[initial]:[]);
  const [status,setStatus]=useState<'idle'|'submitting'|'success'|'error'>('idle');
  const [feedback,setFeedback]=useState('');
  const [widgetVersion,setWidgetVersion]=useState(0);
  const submitting=useRef(false);
  const started=useRef(false);
  const submission=useRef<{body:string;id:string}|null>(null);
  const siteKey=import.meta.env.VITE_TURNSTILE_SITE_KEY as string|undefined;
  function toggle(value:string) {setSelected(old=>old.includes(value)?old.filter(v=>v!==value):value==='unsure'?[value]:[...old.filter(v=>v!=='unsure'),value]);}
  async function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(submitting.current)return;
    if(!selected.length){setStatus('error');setFeedback('Choose at least one service or Not sure yet.');return;}
    submitting.current=true;setStatus('submitting');setFeedback('');
    const form=event.currentTarget;const values=new FormData(form);
    const get=(key:string)=>String(values.get(key)||'').trim();
    const payload={name:get('name'),email:get('email'),company:get('company'),solution:legacyService(selected),services:[...selected].sort(),budget:get('budget'),timeline:get('timeline'),project_type:get('project_type'),message:get('message'),website:get('website'),consent:values.get('consent')==='on',source_path:sourcePath()};
    try{
      const body=JSON.stringify(payload);
      if(submission.current?.body!==body)submission.current={body,id:crypto.randomUUID()};
      const res=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,submission_id:submission.current.id,turnstile_token:get('cf-turnstile-response')})});
      const result=await res.json() as {ok?:boolean;error?:string;message?:string;reference?:string};
      if(!res.ok||!result.ok){setStatus('error');setFeedback(result.error||'Unable to submit. Please try again.');return;}
      setStatus('success');setFeedback(result.message||'Your inquiry has been received.');
      if(result.reference){try{sessionStorage.setItem('portfolio-inquiry-confirmed','1');}catch{/* storage disabled */}window.location.assign('/thank-you');}
      form.reset();setSelected([]);submission.current=null;
    }catch{setStatus('error');setFeedback('Unable to connect to the submission service. Please retry.');}
    finally{submitting.current=false;setWidgetVersion(v=>v+1);}
  }
  return <form className="lead-form" onSubmit={handleSubmit} aria-busy={status==='submitting'} onFocusCapture={()=>{if(!started.current){started.current=true;track('form_start');}}}>
    <div className="form-head"><span className="form-head-icon"><Send size={19} aria-hidden="true"/></span><div><h3>Tell me about your project</h3><p>Share your goals and choose the services you need.</p></div></div>
    <div className="form-grid">
      <label>Full name *<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your name"/></label>
      <label>Email *<input type="email" name="email" autoComplete="email" required maxLength={160} placeholder="you@company.com"/></label>
      <label className="full">Business / website (optional)<input name="company" autoComplete="organization" maxLength={200} placeholder="Company name or website URL"/></label>
      <fieldset className="full lead-services"><legend>What can I help with? * (select all that apply)</legend><div className="lead-service-options">{SERVICE_OPTIONS.map(option=><label key={option.value} className={selected.includes(option.value)?'is-selected':''}><input type="checkbox" checked={selected.includes(option.value)} onChange={()=>toggle(option.value)}/><span>{option.label}</span></label>)}</div></fieldset>
      <label>Estimated budget (USD)<select name="budget" defaultValue=""><option value="">Prefer not to specify</option>{BUDGETS.map(v=><option key={v}>{v}</option>)}</select></label>
      <label>Project timeline<select name="timeline" defaultValue=""><option value="">Prefer not to specify</option>{TIMELINES.map(v=><option key={v}>{v}</option>)}</select></label>
      <label className="full">Project type<select name="project_type" defaultValue=""><option value="">Choose project type (optional)</option>{PROJECT_TYPES.map(v=><option key={v}>{v}</option>)}</select></label>
      <label className="full">Project details *<textarea name="message" required minLength={10} maxLength={2500} rows={5} placeholder="What are you looking to build, improve, or solve?"/></label>
      <div className="lead-honeypot" aria-hidden="true"><label htmlFor="lead-website-field">Leave this field empty</label><input id="lead-website-field" name="website" tabIndex={-1} autoComplete="off"/></div>
      <label className="full lead-consent"><input type="checkbox" name="consent" required/><span>I agree to be contacted about this inquiry. Read the <a href="/privacy">privacy notice</a>.</span></label>
    </div>
    {siteKey&&<Turnstile key={widgetVersion} siteKey={siteKey}/>}
    <button disabled={status==='submitting'} type="submit" className="button button-primary form-submit">{status==='submitting'?'Submitting Your Inquiry…':'Submit Project Inquiry'}<ArrowRight size={18} aria-hidden="true"/></button>
    <p className="form-disclosure">Your inquiry is saved for follow-up. Budget ranges are estimates, not quotes.</p><div className="lead-feedback" role="status" aria-live="polite">{status==='success'&&<p className="lead-success"><CircleCheck size={18} aria-hidden="true"/>{feedback}</p>}{status==='error'&&<p className="lead-error">{feedback}</p>}</div>
    <p className="form-fallback">Questions before you submit? <a href={`mailto:${EMAIL}`}>Email me directly</a>.</p>
  </form>;
}
