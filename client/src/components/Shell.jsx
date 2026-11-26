import { useEffect, useState } from 'react';
import { useApp } from '../context.jsx';
import { TITLES } from './ui.jsx';
import Onboarding from './Onboarding.jsx';
import { onboardKey } from '../kits.js';
import { Avatar } from './Characters.jsx';
import { getGender } from '../gender.js';
import Dashboard from '../pages/Dashboard.jsx';
import Products from '../pages/Products.jsx';
import Orders from '../pages/Orders.jsx';
import Customers from '../pages/Customers.jsx';
import Payments from '../pages/Payments.jsx';
import Marketing from '../pages/Marketing.jsx';
import Assistant from '../pages/Assistant.jsx';
import Analytics from '../pages/Analytics.jsx';
import Settings from '../pages/Settings.jsx';

const PAGES = { dashboard: Dashboard, products: Products, orders: Orders, customers: Customers, payments: Payments, marketing: Marketing, assistant: Assistant, analytics: Analytics, settings: Settings };
const NAV = [
  ['dashboard', '🏠'], ['products', '📦'], ['orders', '🧾'], ['customers', '👥'], ['payments', '💳'],
  ['sep', 'AI Tools'], ['marketing', '✨'], ['assistant', '🤖'],
  ['sep', 'Insights'], ['analytics', '📊'], ['settings', '⚙️'],
];

export default function Shell({ path }) {
  const { user, logout, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [onb, setOnb] = useState(() => !localStorage.getItem(onboardKey(user.id)));
  useEffect(() => { const h = () => setOnb(true); window.addEventListener('bz-onboard', h); return () => window.removeEventListener('bz-onboard', h); }, []);
  useEffect(() => setOpen(false), [path]);
  const Page = PAGES[path];
  const gender = getGender();
  const first = user.name.trim().split(' ')[0];

  return (
    <div className="shell">
      {onb && <Onboarding onClose={() => setOnb(false)} />}
      <aside className={'sidebar' + (open ? ' open' : '')}>
        <a className="brand" href="#/dashboard"><span className="brand-logo">B</span> Bizora AI</a>
        <a className="side-me" href="#/settings" title="Your profile">
          <Avatar gender={gender} />
          <b>Hi, {first}! <span className="wave">👋</span></b>
          <small>{user.business_name}</small>
        </a>
        <nav className="nav">
          {NAV.map(([id, ico], i) => (id === 'sep'
            ? <div className="sep" key={'s' + i}>{ico}</div>
            : <a key={id} href={'#/' + id} className={path === id ? 'active' : ''}><span className="ico">{ico}</span>{TITLES[id]}</a>))}
        </nav>
        <div className="sidebar-foot">
          {user.plan === 'free' ? (
            <div className="go-premium">
              <span className="crown">👑</span>
              <b>Go Premium</b>
              <p>More AI credits, more products and more insights.</p>
              <a className="btn btn-primary btn-sm" href="#/settings">Upgrade now</a>
            </div>
          ) : <span className="plan-chip">{user.plan} plan</span>}
          <div style={{ marginTop: 10 }}><a href="#/" onClick={(e) => { e.preventDefault(); logout(); }} style={{ color: 'inherit' }}>Log out →</a></div>
        </div>
      </aside>
      <div className={'backdrop-nav' + (open ? ' open' : '')} onClick={() => setOpen(false)} />
      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" aria-label="Menu" onClick={() => setOpen((o) => !o)}>☰</button>
          <h1>{TITLES[path]}</h1>
          <button className="icon-btn" title="Switch theme" onClick={toggleTheme}>🌓</button>
          <a className="user-chip" href="#/settings">
            <span className="avatar"><Avatar gender={gender} /></span>
            <span className="who"><b>{user.name}</b><span className="muted small">{user.business_name}</span></span>
          </a>
        </header>
        <main className="view" key={path}><Page /></main>
      </div>
    </div>
  );
}
