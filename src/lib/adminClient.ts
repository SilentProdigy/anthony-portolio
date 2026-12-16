export class AdminError extends Error { constructor(message:string,publicStatus:number){super(message);this.status=publicStatus;} status:number; }
export async function adminCall<T>(action:string,fields:Record<string,unknown>={}):Promise<T>{
 const res=await fetch('/api/admin',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...fields})});
 const data=await res.json();
 if(!res.ok)throw new AdminError(data.error||'Request failed.',res.status);
 return data as T;
}
