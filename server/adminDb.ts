export function dbRoot(){
  const url=new URL(process.env.SUPABASE_URL||'');
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url.origin)||!process.env.SUPABASE_SECRET_KEY)throw Error('Database not configured');
  return url.origin;
}
export async function adminDb(path:string,method='GET',body?:unknown,prefer?:string){
  const headers:Record<string,string>={apikey:process.env.SUPABASE_SECRET_KEY||'','Content-Type':'application/json'};
  if(prefer)headers.Prefer=prefer;
  const res=await fetch(dbRoot()+'/rest/v1/'+path,{method,headers,...(body===undefined?{}:{body:JSON.stringify(body)}),signal:AbortSignal.timeout(8000)});
  if(!res.ok){console.error('Portfolio DB operation failed:',res.status);throw Error('Database request failed');}
  if(res.status===204)return null;
  const text=await res.text();return text?JSON.parse(text):null;
}
