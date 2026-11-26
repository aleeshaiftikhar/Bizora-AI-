import { useState } from 'react';
import api from '../api.js';
import { useApp } from '../context.jsx';
import { useAsync } from '../hooks.js';
import { Async, BarChart, BusyButton, Donut, EmptyState, HBars, Insight, Kpi, PayBadge, StatusBadge } from '../components/ui.jsx';
import { OrderModal } from '../components/OrderModals.jsx';
import { money, orderNo, originOf } from '../utils.js';
import { Boy, Girl } from '../components/Characters.jsx';
import { getGender } from '../gender.js';

/* Button that fills an empty account with the demo bakery */
export function SampleDataButton({ onDone, className = 'btn btn-soft' }) {
  const { toast } = useApp();
  return (
    <BusyButton className={className} onClick={async () => {
      try { await api.post('/demo/seed'); toast('Sample data loaded for your business'); onDone(); } catch (e) { toast(e.message, 'err'); }
    }}>Load sample data</BusyButton>
  );
}

export default function Dashboard() {
  const { user } = useApp();
  const Who = getGender() === 'boy' ? Boy : Girl;
  const state = useAsync(async () => {
    const [analytics, orders] = await Promise.all([api.get('/analytics'), api.get('/orders')]);
    return { analytics, orders };
  });
  const quick = useAsync(() => api.get('/ai/quick-insights'));
  const [open, setOpen] = useState(null);

  const first = user.name.split(' ')[0];
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const reloadAll = () => { state.reload(); quick.reload(); };

  return (
    <Async state={state}>
      {({ analytics: a, orders }) => {
        const k = a.kpis;
        if (!k.products && !orders.length) {
          return (
            <>
              <div className="page-head"><div><h2>{greet}, {first} 👋</h2><p>Let's get {user.business_name} set up.</p></div></div>
              <div className="card">
                <EmptyState icon="🚀" title="Your dashboard is waiting" text="Add your first product, or load sample data from a demo bakery to see how everything works.">
                  <div className="row" style={{ justifyContent: 'center' }}>
                    <a className="btn btn-primary" href="#/products">Add a product</a>
                    <SampleDataButton onDone={reloadAll} />
                  </div>
                </EmptyState>
              </div>
            </>
          );
        }
        const g = k.growth;
        return (
          <>
            <section className="dash-hero">
              <div className="dh-char"><Who /></div>
              <div className="dh-text">
                <h2>{greet}, {first}! <span className="sun">{hour < 18 ? '☀️' : '🌙'}</span></h2>
                <p>Here's how {user.business_name} is doing today.</p>
                <div className="row">
                  <a className="btn btn-primary" href="#/orders?new=1">+ New order</a>
                  <a className="btn btn-soft" href="#/marketing">✨ Create content</a>
                  <button className="btn btn-ghost" onClick={() => window.dispatchEvent(new Event('bz-onboard'))}>🎯 Business kit</button>
                </div>
              </div>
              <span className="dh-plant" aria-hidden="true">🪴</span>
            </section>
            <div className="grid g4 stagger">
              <Kpi tone="mint" icon="💰" label="Total sales" value={k.total_sales} isMoney
                sub={g === null ? 'Collected ' + money(k.collected) : <><span className={g >= 0 ? 'up' : 'down'}>{g >= 0 ? '▲' : '▼'} {Math.abs(g)}%</span> vs last month</>} />
              <Kpi tone="peach" icon="🧾" label="Total orders" value={k.total_orders} sub={'Avg order ' + money(k.avg_order)} />
              <Kpi tone="sun" icon="⏳" label="Pending orders" value={k.pending_orders} sub="Being processed right now" />
              <Kpi tone="sky" icon="💳" label="Still to collect" value={k.outstanding} isMoney sub={'Collected ' + money(k.collected)} />
            </div>
            <div className="grid g-main mt">
              <div className="card">
                <div className="row between"><h3>Sales, last 6 months</h3><a href="#/analytics" className="small">Full analytics →</a></div>
                <BarChart data={a.monthly.map((m) => ({ label: m.label, value: m.sales }))} />
              </div>
              <div className="card"><h3>Orders by status</h3><Donut counts={a.status_counts} /></div>
            </div>
            <div className="grid g2 mt">
              <div className="card">
                <div className="row between"><h3>🤖 AI insights</h3><a href="#/assistant" className="small">Open assistant →</a></div>
                {quick.data
                  ? (quick.data.insights.length ? quick.data.insights.map((i, n) => <Insight key={i.title} i={i} n={n} />) : <p className="muted">No insights yet. Record a few orders and check back.</p>)
                  : <><div className="skeleton" /><div className="skeleton" /></>}
              </div>
              <div className="card"><h3>Best sellers</h3><HBars data={a.best_sellers.map((b) => ({ label: b.name, value: b.qty }))} fmt={(v) => v + ' sold'} /></div>
            </div>
            <div className="grid g-main2 mt">
              <div className="card">
                <div className="row between"><h3>Recent orders</h3><a href="#/orders" className="see-all">See all</a></div>
                <div className="recent-list">
                  {orders.slice(0, 5).map((o) => (
                    <div key={o.id} className="recent-row" role="button" tabIndex={0} onClick={(e) => setOpen({ id: o.id, origin: originOf(e) })} onKeyDown={(e) => e.key === 'Enter' && setOpen({ id: o.id, origin: originOf(e) })}>
                      <span className="rr-ini">{(o.customer_name || '?').trim()[0].toUpperCase()}</span>
                      <span className="rr-main"><b>{o.customer_name}</b><small>{orderNo(o.id)} · {money(o.total)}</small></span>
                      <PayBadge s={o.payment_status} /><StatusBadge s={o.status} />
                      <span className="rr-go" aria-hidden="true">›</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card ai-card">
                <span className="ai-star">⭐</span>
                <h3>Grow with AI</h3>
                <p className="muted">Captions, hashtags and ready posts, made just for {user.business_name}.</p>
                <a className="btn btn-primary" href="#/marketing">Create now</a>
              </div>
            </div>
            {open && <OrderModal id={open.id} origin={open.origin} onClose={() => setOpen(null)} onChange={reloadAll} />}
          </>
        );
      }}
    </Async>
  );
}
