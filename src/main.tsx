import React from 'react';
import { loadPublicContent } from './lib/publicContent';
import ReactDOM from 'react-dom/client';
import App from './App';
import SolutionPage from './SolutionPage';
import UtilityPage from './pages/UtilityPage';
import AboutPage from './pages/AboutPage';
import PortfolioPage from './pages/PortfolioPage';
import CaseStudyPage from './pages/CaseStudyPage';
import ThankYouPage from './pages/ThankYouPage';
import { rememberCampaign, track } from './lib/leadTracking';
import ContactPage from './pages/ContactPage';
import { resolveRoute } from '../shared/routes.ts';
import './index.css';
import './portfolio-v2.css';
const route = resolveRoute(window.location.pathname);
if(route.kind!=='admin'){rememberCampaign();track('page_view');}
document.addEventListener('click', event => { const target = event.target; if (!(target instanceof Element)) return; const link = target.closest<HTMLAnchorElement>('a[href]'); if (link && link.origin === location.origin && (link.pathname === '/contact' || link.hash === '#contact')) track('contact_click'); });
async function start(){
if(route.kind==='admin'){const {default:AdminPage}=await import('./pages/AdminPage');ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><AdminPage page={route.page}/></React.StrictMode>);return;}
await loadPublicContent();
const page = route.kind === 'home' ? <App/> : route.kind === 'solution' ? <SolutionPage slug={route.slug}/> : route.kind === 'about' ? <AboutPage/> : route.kind === 'portfolio' ? <PortfolioPage/> : route.kind === 'project' ? <CaseStudyPage slug={route.slug}/> : route.kind === 'contact' ? <ContactPage/> : route.kind === 'thank-you' ? <ThankYouPage/> : <UtilityPage privacy={route.kind === 'privacy'}/>;
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode>{page}</React.StrictMode>);
}
void start();
