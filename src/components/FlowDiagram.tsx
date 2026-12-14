import { Sparkles, Check } from 'lucide-react';
import { services, outcomes } from '../data/services';
import { solutionHref } from '../solutionContent';

const pathIn = (y: number) => `M 180 ${y} C 262 ${y}, 257 252, 307 252`;
const pathOut = (y: number) => `M 493 252 C 544 252, 538 ${y}, 620 ${y}`;

export default function FlowDiagram({ paused }: { paused: boolean }) {
  return (
    <div className="flow-wrap">
      <div className="flow-label-row">
        <span>MY SPECIALTIES</span>
        <span>YOUR BUSINESS OUTCOMES</span>
      </div>
      <div className="flow-stage" aria-label="Five digital services connect through one partner to create stronger business outcomes">
        <svg className="flow-wires" viewBox="0 0 800 520" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="wire-in" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#36b7f6" />
              <stop offset="100%" stopColor="#5b56e8" />
            </linearGradient>
            <linearGradient id="wire-out" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#5b56e8" />
              <stop offset="100%" stopColor="#a361ef" />
            </linearGradient>
          </defs>
          {services.map((service, i) => {
            const d = pathIn(80 + i * 88);
            return (
              <g key={service.name}>
                <path d={d} className="wire-base" />
                <path d={d} className="wire-dash incoming" />
                {!paused && <circle className="flow-particle" r="4.2" fill="#46c6ff">
                  <animateMotion path={d} dur={`${4.1 + i * .35}s`} begin={`${i * -.4}s`} repeatCount="indefinite" />
                </circle>}
              </g>
            );
          })}
          {outcomes.map((outcome, i) => {
            const d = pathOut(80 + i * 88);
            return (
              <g key={outcome.title}>
                <path d={d} className="wire-base" />
                <path d={d} className="wire-dash outgoing" />
                {!paused && <circle className="flow-particle" r="4.2" fill="#9d66ff">
                  <animateMotion path={d} dur={`${4.3 + i * .35}s`} begin={`${i * -.38}s`} repeatCount="indefinite" />
                </circle>}
              </g>
            );
          })}
        </svg>
        <div className="flow-rail flow-left">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <a href={solutionHref(service.slug)} className="flow-card" key={service.name} style={{ top: `${48 + i * 88}px` }}>
                <span className="flow-card-icon"><Icon size={19} aria-hidden="true" /></span>
                <span><strong>{service.short}</strong><small>{service.subtitle}</small></span>
              </a>
            );
          })}
        </div>
        <div className="flow-hub">
          <span className="hub-ring" aria-hidden="true" />
          <div className="hub-center">
            <span className="hub-symbol" aria-hidden="true"><Sparkles size={26} /></span>
            <small>ONE DIGITAL PARTNER</small>
            <strong>One partner.<br />Multiple solutions.</strong>
          </div>
        </div>
        <div className="flow-rail flow-right">
          {outcomes.map((outcome, i) => {
            const Icon = outcome.icon;
            return (
              <div className="flow-card" key={outcome.title} style={{ top: `${48 + i * 88}px` }}>
                <span className="flow-card-icon result"><Icon size={19} aria-hidden="true" /></span>
                <span><strong>{outcome.title}</strong><small>{outcome.subtitle}</small></span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flow-mobile">
        <div className="flow-mobile-label">FIVE CONNECTED SOLUTIONS</div>
        <div className="mobile-service-list">
          {services.map((service) => {
            const Icon = service.icon;
            return <a key={service.name} href={solutionHref(service.slug)}><Icon size={17} aria-hidden="true" />{service.short}</a>;
          })}
        </div>
        <div className="mobile-connector" aria-hidden="true"><span /></div>
        <div className="mobile-hub">
          <span className="mobile-hub-symbol" aria-hidden="true"><Sparkles size={26} /></span>
          <div><small>ONE DIGITAL PARTNER</small><strong>One partner. Multiple solutions.</strong></div>
        </div>
        <div className="mobile-connector" aria-hidden="true"><span /></div>
        <div className="mobile-outcomes">
          {outcomes.map((outcome) => <span key={outcome.title}><Check size={14} aria-hidden="true" />{outcome.title}</span>)}
        </div>
      </div>
    </div>
  );
}

