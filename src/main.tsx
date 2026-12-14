import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import SolutionPage from './SolutionPage';
import UtilityPage from './pages/UtilityPage';
import { resolveRoute } from '../shared/routes.ts';
import './index.css';
const route = resolveRoute(window.location.pathname);
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode>{route.kind === 'home' ? <App/> : route.kind === 'solution' ? <SolutionPage slug={route.slug}/> : <UtilityPage privacy={route.kind === 'privacy'}/>}</React.StrictMode>);
