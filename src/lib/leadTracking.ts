import { cleanSource, ATTRIBUTION_KEYS } from '../../shared/attribution.ts';
const key = 'portfolio-campaign-v2';
export function rememberCampaign() {
  try {
    const clean = new URL(cleanSource(location.pathname+location.search),'https://portfolio.invalid');
    const campaign = new URLSearchParams();
    for (const k of ATTRIBUTION_KEYS.filter(k=>k.startsWith('utm_'))) {const v=clean.searchParams.get(k);if(v)campaign.set(k,v);}
    if(campaign.size && !sessionStorage.getItem(key)) sessionStorage.setItem(key,campaign.toString());
  } catch { /* storage disabled */ }
}
export function sourcePath() {
  const current = new URL(cleanSource(location.pathname+location.search),'https://portfolio.invalid');
  try {const campaign=new URLSearchParams(sessionStorage.getItem(key)||'');for(const k of ATTRIBUTION_KEYS.filter(k=>k.startsWith('utm_'))) {const v=campaign.get(k);if(v&&!current.searchParams.has(k))current.searchParams.set(k,v);}}catch{ /* storage disabled */ }
  return cleanSource(current.pathname+current.search);
}
export type EventName='page_view'|'contact_click'|'form_start'|'booking_click';
export function track(event:EventName) {
  if(import.meta.env.VITE_PORTFOLIO_ANALYTICS!=='on')return;
  if(navigator.doNotTrack==='1'||(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl===true)return;
  void fetch('/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,source_path:sourcePath()}),keepalive:true}).catch(()=>{});
}
export function bookingUrl() {
  const value=import.meta.env.VITE_BOOKING_URL;
  try {const url=new URL(value||'');return url.protocol==='https:'&&!url.username&&!url.password?url.href:null;}catch{return null;}
}
