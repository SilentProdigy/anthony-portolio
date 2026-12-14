import vouxr from '../assets/img/vouxr-banner.png';
import fleet from '../assets/img/fleetrackr-mobile-app.png';
export type Project = {
  slug: string; title: string; category: string; label: string; description: string; href: string;
  image: string | null; alt: string; challenge: string; approach: string; features: string[];
  stack: string[]; role: string; outcome: string; workflow: string[];
};
export const projects: Project[] = [
  { slug: 'vouxr-rewards', title: 'Vouxr Rewards', category: 'Web applications', label: 'CUSTOMER LOYALTY · WEB APP',
    description: 'A mobile-first loyalty and membership platform connecting customer rewards with business workflows.',
    href: 'https://vouxr-ai.vercel.app/', image: vouxr, alt: 'Vouxr rewards application preview',
    challenge: 'Businesses need a consistent way to organize memberships, loyalty rewards and repeat customer interactions without relying on disconnected manual records.',
    approach: 'A customer-facing rewards experience paired with business-facing membership and rewards tools. Separate user journeys make the platform easier to navigate for each audience.',
    features: ['Membership accounts and digital passes', 'Points and stamp-card rewards', 'Customer QR experience', 'Business member and rewards management', 'Business dashboard and analytics views'],
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase'], role: 'Product development, interface design and application implementation.',
    outcome: 'The project demonstrates how a digital loyalty experience can connect customer interactions with business workflows. Measured retention or revenue improvements are not available.',
    workflow: ['Customer enrollment', 'Digital pass', 'Rewards activity', 'Business management'] },
  { slug: 'fleet-tracker', title: 'FleeTracker', category: 'Web applications', label: 'FLEET MANAGEMENT · PWA',
    description: 'A mobile-first rental management application for vehicles, bookings, customers and business records.',
    href: 'https://fleetrackr.vercel.app/', image: fleet, alt: 'FleeTracker mobile application preview',
    challenge: 'Rental businesses need to coordinate vehicle availability, customer records and bookings in one usable workflow.',
    approach: 'A mobile-oriented interface organizes the core rental records and supports day-to-day operational tasks.',
    features: ['Vehicle management', 'Booking records', 'Customer information', 'Rental business records', 'Mobile-first PWA experience'],
    stack: [], role: 'Application development and mobile user experience.',
    outcome: 'The project illustrates a centralized rental-management experience. Operational savings and production usage have not been independently measured.',
    workflow: ['Vehicle records', 'Bookings', 'Customer records', 'Rental operations'] },
  { slug: 'eagles-wings-pos', title: 'Eagles-Wings POS', category: 'Business systems', label: 'OPERATIONS · BUSINESS SYSTEM',
    description: 'A multi-store point-of-sale and business management system designed around sales, inventory and staff workflows.',
    href: 'https://eagles-wings-pos.vercel.app/', image: null, alt: '',
    challenge: 'Multi-store operations need consistent product, inventory, sales and staff workflows rather than separate disconnected records.',
    approach: 'A modular application brings transaction and back-office workflows into a shared dashboard. The system is under active development and individual modules require production validation.',
    features: ['Point-of-sale and product management', 'Inventory and materials', 'Recipes and production batches', 'Expenses, invoices and customer records', 'Staff roles and operational reporting'],
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase'], role: 'Full-stack system development, interface design and operational workflow implementation.',
    outcome: 'The project demonstrates the architecture and workflow coverage of a multi-store business application. It is not presented as a certified accounting or production-ready system.',
    workflow: ['Products & materials', 'Sales & inventory', 'Expenses & invoices', 'Reports & staff'] },
];
export const getProject = (slug: string) => projects.find(project => project.slug === slug);
