// Server-only optional HighLevel integration. No workflow enrollment or marketing consent changes.
export async function syncGhl(lead:{name:string;email:string;company:string|null}):Promise<'sent'|'failed'|'skipped'> {
  if(process.env.GHL_MODE!=='on')return 'skipped';
  const token=process.env.GHL_PRIVATE_TOKEN,locationId=process.env.GHL_LOCATION_ID;
  if(!token||!locationId)return 'failed';
  try{
    const result=await fetch('https://services.leadconnectorhq.com/contacts/upsert',{method:'POST',headers:{Authorization:'Bearer '+token,Version:'2021-07-28','Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({locationId,name:lead.name,email:lead.email,source:'Portfolio inquiry',...(lead.company?{companyName:lead.company}:{})}),signal:AbortSignal.timeout(7000)});
    if(!result.ok){console.error('HighLevel upsert failed:',result.status);return 'failed';}
    return 'sent';
  }catch{return 'failed';}
}
