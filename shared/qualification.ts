import { SERVICE_CATALOG, OTHER_SERVICE } from './services.ts';
export const SERVICE_OPTIONS = [...Object.entries(SERVICE_CATALOG).map(([value,label])=>({value,label})),{value:'business-systems',label:'Custom Business Systems'},{value:'ai-integrations',label:'AI Solutions & Integrations'},{value:'unsure',label:'Not sure yet'}];
export const BUDGETS = ['Not sure yet','Under USD 500','USD 500–1,499','USD 1,500–4,999','USD 5,000–9,999','USD 10,000+'] as const;
export const TIMELINES = ['Flexible / exploring','As soon as possible','Within 2–4 weeks','Within 1–3 months','More than 3 months'] as const;
export const PROJECT_TYPES = ['New project','Improve an existing project','Ongoing support','Not sure yet'] as const;
export type Qualification = { services: string[]; budget: string | null; timeline: string | null; project_type: string | null };
export function parseQualification(input: Record<string,unknown>): Qualification | null {
  const raw = input.services ?? [];
  if (!Array.isArray(raw) || raw.length > SERVICE_OPTIONS.length || raw.some(v=>typeof v!=='string'||!SERVICE_OPTIONS.some(s=>s.value===v))) return null;
  const services = [...new Set(raw)] as string[];
  if (services.includes('unsure') && services.length>1) return null;
  const valid = (value:unknown, choices:readonly string[]) => value===undefined||value===null||value===''||typeof value==='string'&&choices.includes(value);
  if(!valid(input.budget,BUDGETS)||!valid(input.timeline,TIMELINES)||!valid(input.project_type,PROJECT_TYPES)) return null;
  return {services,budget:typeof input.budget==='string'&&input.budget?input.budget:null,timeline:typeof input.timeline==='string'&&input.timeline?input.timeline:null,project_type:typeof input.project_type==='string'&&input.project_type?input.project_type:null};
}
export function legacyService(services:string[]):string {
  if(services.length!==1||services[0]==='unsure') return OTHER_SERVICE;
  return SERVICE_CATALOG[services[0] as keyof typeof SERVICE_CATALOG] ?? SERVICE_CATALOG['web-development'];
}
export function qualificationSummary(q:Qualification):string {
  return ['Services: '+(q.services.map(v=>SERVICE_OPTIONS.find(s=>s.value===v)?.label).filter(Boolean).join(', ')||'Not specified'),'Budget: '+(q.budget||'Not specified'),'Timeline: '+(q.timeline||'Not specified'),'Project type: '+(q.project_type||'Not specified')].join('\n');
}
export const isSubmissionId=(id:unknown):id is string => typeof id==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
