import { useEffect, useState } from 'react';
import { ArrowUpRight, CircleCheck, Mail } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import BookingLink from '../components/BookingLink';
export default function ThankYouPage(){
  const [confirmed]=useState(()=>{try{return sessionStorage.getItem('portfolio-inquiry-confirmed')==='1';}catch{return false;}});
  useEffect(()=>{let tag=document.querySelector<HTMLMetaElement>('meta[name="robots"]');if(!tag){tag=document.createElement('meta');tag.name='robots';document.head.appendChild(tag);}tag.content='noindex';},[]);
  return <PageLayout title="Thank you" description="Next steps for your project consultation." contact={false}><section className="v2-hero"><div className="container"><div className="v2-panel lead-thanks"><CircleCheck size={44} aria-hidden="true"/><span className="section-kicker">NEXT STEPS</span><h1>{confirmed?'Thank you for your inquiry.':'Let’s discuss your project.'}</h1><p className="v2-lead">{confirmed?'Your inquiry has been received. I’ll review your requirements and follow up by email.':'If you have not yet submitted an inquiry, please use the consultation form.'}</p><div className="v2-actions"><BookingLink/><a href={confirmed?'/portfolio':'/contact'} className="button button-primary">{confirmed?'Explore my work':'Open inquiry form'} <ArrowUpRight size={18}/></a><a href="mailto:lopez.anthonymark16@gmail.com" className="inline-link"><Mail size={16}/> Email me directly</a></div></div></div></section></PageLayout>;
}
