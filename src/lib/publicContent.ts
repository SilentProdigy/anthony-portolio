import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { solutions } from '../solutionContent';
import { isCmsKey } from '../../shared/admin.ts';
const values:Record<string,string>={};
export const homeHeadline='I build digital experiences, intelligent systems and automated workflows.';
export const homeIntro='I’m Anthony Mark Lopez. I help businesses connect websites, custom software, CRM automation and design into practical digital solutions.';
export function contentValue(key:string,fallback:string){return values[key]||fallback;}
export async function loadPublicContent(){
  if(import.meta.env.VITE_PORTFOLIO_CMS!=='on')return;
  try{
    const res=await fetch('/api/content',{signal:AbortSignal.timeout(2500)});if(!res.ok)return;
    const body=await res.json() as {data?:Record<string,unknown>};
    for(const [key,value] of Object.entries(body.data||{}))if(isCmsKey(key)&&typeof value==='string'&&value.length<=2000)values[key]=value;
    profile.summary=contentValue('about.summary',profile.summary);
    for(const p of projects)for(const field of ['description','challenge','approach','outcome'] as const)p[field]=contentValue('project.'+p.slug+'.'+field,p[field]);
    for(const s of solutions)for(const field of ['title','subtitle','promise'] as const)s[field]=contentValue('service.'+s.slug+'.'+field,s[field]);
  }catch{/* use original repository content */}
}
