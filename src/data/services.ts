import { Workflow, MonitorSmartphone, Palette, Megaphone, Headphones, Users, Globe2, ShieldCheck } from 'lucide-react';
import { SERVICE_CATALOG } from '../../shared/services.ts';

export const services = [
  { slug: 'ghl-automation', name: SERVICE_CATALOG['ghl-automation'], short: 'GoHighLevel', icon: Workflow, subtitle: 'CRM & automation', description: 'CRM setup, pipelines, lead nurturing, workflow automation, funnels, forms, appointment systems, campaigns, and integrations.', featured: true },
  { slug: 'web-development', name: SERVICE_CATALOG['web-development'], short: 'Web Specialist', icon: MonitorSmartphone, subtitle: 'Websites & web apps', description: 'Modern websites, WordPress, Shopify, high-converting landing pages, custom business applications, maintenance, and optimization.', featured: true },
  { slug: 'graphic-design', name: SERVICE_CATALOG['graphic-design'], short: 'Graphic Design', icon: Palette, featured: false, subtitle: 'Brand & creatives', description: 'Professional marketing graphics, social media creatives, advertising assets, promotional materials, and consistent brand visuals.' },
  { slug: 'social-media-management', name: SERVICE_CATALOG['social-media-management'], short: 'Social Media', icon: Megaphone, featured: false, subtitle: 'Content & growth', description: 'Content planning, branded posts, scheduling, campaign coordination, community engagement support, and performance reporting.' },
  { slug: 'technical-support', name: SERVICE_CATALOG['technical-support'], short: 'Tech Support', icon: Headphones, featured: false, subtitle: 'Help & maintenance', description: 'Technical troubleshooting, website repairs, hosting and DNS support, platform configuration, integrations, and ongoing assistance.' },
];

export const outcomes = [
  { title: 'More qualified leads', subtitle: 'Capture and nurture opportunities', icon: Users },
  { title: 'Smarter operations', subtitle: 'Reduce repetitive manual work', icon: Workflow },
  { title: 'Better digital experience', subtitle: 'Make your website work harder', icon: Globe2 },
  { title: 'Stronger brand presence', subtitle: 'Stand out with consistent visuals', icon: Palette },
  { title: 'Reliable ongoing support', subtitle: 'Keep everything running smoothly', icon: ShieldCheck },
];

