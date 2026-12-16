import { CalendarDays, ArrowUpRight } from 'lucide-react';
import { bookingUrl, track } from '../lib/leadTracking';
export default function BookingLink(){const href=bookingUrl();return href?<a href={href} className="button button-outline" target="_blank" rel="noopener noreferrer" onClick={()=>track('booking_click')}><CalendarDays size={18} aria-hidden="true"/> Book a consultation <ArrowUpRight size={16} aria-hidden="true"/></a>:null;}
