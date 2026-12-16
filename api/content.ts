import { adminDb } from '../server/adminDb.ts';
import { isCmsKey } from '../shared/admin.ts';
export async function GET(){
  if(process.env.PORTFOLIO_CMS!=='on')return Response.json({data:{}},{headers:{'Cache-Control':'no-store'}});
  try{
    const rows=await adminDb('portfolio_cms?select=key,published_text&published_text=not.is.null&limit=200') as {key:string;published_text:string}[];
    const data=Object.fromEntries(rows.filter(row=>isCmsKey(row.key)&&typeof row.published_text==='string'&&row.published_text.length<=2000).map(row=>[row.key,row.published_text]));
    return Response.json({data},{headers:{'Cache-Control':'public, max-age=0, s-maxage=60'}});
  }catch{return Response.json({data:{}},{headers:{'Cache-Control':'no-store'}});}
}
