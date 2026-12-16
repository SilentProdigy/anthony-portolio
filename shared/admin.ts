import { PROJECT_SLUGS, EXPERTISE_SLUGS } from './portfolio.ts';
import { SERVICE_CATALOG } from './services.ts';
export const ADMIN_PAGES=['login','dashboard','leads','pipeline','tasks','projects','services','content','analytics','settings'] as const;
export const STAGES=['new','contacted','qualified','proposal','won','lost','spam'] as const;
export const CMS_FIELDS=[
  {key:'home.headline',label:'Homepage headline',group:'content'},
  {key:'home.intro',label:'Homepage introduction',group:'content'},
  {key:'about.summary',label:'About summary',group:'content'},
  ...PROJECT_SLUGS.flatMap(slug=>['description','challenge','approach','outcome'].map(field=>({key:'project.'+slug+'.'+field,label:slug+' — '+field,group:'projects'}))),
  ...[...Object.keys(SERVICE_CATALOG),...EXPERTISE_SLUGS].flatMap(slug=>['title','subtitle','promise'].map(field=>({key:'service.'+slug+'.'+field,label:slug+' — '+field,group:'services'}))),
];
export const isCmsKey=(key:unknown):key is string=>typeof key==='string'&&CMS_FIELDS.some(field=>field.key===key);
export const isStage=(value:unknown):value is typeof STAGES[number]=>typeof value==='string'&&STAGES.some(stage=>stage===value);
export const isUuid=(value:unknown):value is string=>typeof value==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
export function csvCell(value:unknown):string {
  let text=value===null||value===undefined?'':String(value);
  if (/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(text)) text="'"+text;
  return '"'+text.replace(/"/g,'""')+'"';
}
export function validDate(value:unknown):value is string {
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const date=new Date(value+'T00:00:00Z');return !Number.isNaN(date.valueOf())&&date.toISOString().slice(0,10)===value;
}
export function legacyStage(stage:typeof STAGES[number]) {return stage==='proposal'?'qualified':stage==='won'||stage==='lost'?'closed':stage;}
