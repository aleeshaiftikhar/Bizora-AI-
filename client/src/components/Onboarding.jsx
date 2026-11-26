import { useState } from 'react';
import { createPortal } from 'react-dom';
import api from '../api.js';
import { useApp } from '../context.jsx';
import { KITS, fillKit, kitFor, onboardKey, saveCats } from '../kits.js';
import { copyText } from '../utils.js';
import { Tilt } from './Tilt.jsx';

/* Ready captions, hashtags and tips for a business kit (used here and on the AI Marketing page) */
export function KitCaptions({ kit, user }) {
  const { toast } = useApp();
  const copy = async (text) => { await copyText(text); toast('Copied. Paste it in your post'); };
  const tags = kit.tags.map((t) => '#' + t).join(' ');
  return (
    <div className="kit-captions">
      {kit.captions.map(([title, text], i) => {
        const full = fillKit(text, user) + '\n\n' + tags;
        return (
          <Tilt key={title} className="result kit-cap" max={4} style={{ animationDelay: i * 0.08 + 's' }}>
            <div className="rtitle"><span>{kit.emoji} {title}</span><button className="btn btn-soft btn-sm" onClick={() => copy(full)}>Copy</button></div>
            <div className="rtext">{fillKit(text, user)}</div>
          </Tilt>
        );
      })}
      <div className="chips" style={{ marginBottom: 12 }}>
        {kit.tags.map((t) => <button key={t} className="chip" onClick={() => copy('#' + t)}>#{t}</button>)}
        <button className="chip on" onClick={() => copy(tags)}>Copy all</button>
      </div>
      <div className="kit-tips">{kit.tips.map((t) => <span key={t}>💡 {t}</span>)}</div>
    </div>
  );
}

export default function Onboarding({ onClose }) {
  const { user, setUser, toast } = useApp();
  const [step, setStep] = useState(0);
  const [kit, setKit] = useState(() => kitFor(user.business_type));
  const [other, setOther] = useState('');
  const [picked, setPicked] = useState([]);

  const choose = (k) => { setKit(k); setPicked(k.cats.map(([n]) => n)); if (k.id !== 'general') go(k); };
  const go = (k) => { setPicked(k.cats.map(([n]) => n)); setStep(1); };
  const useOther = () => { const k = kitFor(other); setKit(k); setPicked(k.cats.map(([n]) => n)); setStep(1); };
  const toggle = (n) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  const finish = async () => {
    saveCats(user.id, picked);
    localStorage.setItem(onboardKey(user.id), '1');
    const type = kit.id === 'general' && other.trim() ? other.trim().slice(0, 60) : kit.type;
    try { const r = await api.put('/me', { business_type: type }); setUser(r.user); } catch (e) { /* kit still works without saving type */ }
    toast('Your shop is ready. Add your first product!');
    onClose();
    window.location.hash = '#/products';
  };
  const skip = () => { localStorage.setItem(onboardKey(user.id), '1'); onClose(); };

  return createPortal(
    <div className="onb" role="dialog" aria-modal="true">
      <span className="orb o1" /><span className="orb o2" /><span className="orb o3" />
      <div className="onb-in">
        <button className="onb-skip" onClick={skip}>{step === 0 ? 'Skip for now' : '✕'}</button>
        {step === 0 && (
          <div className="onb-step" key="s0">
            <span className="pill onb-pill">👋 Welcome, {user.name.split(' ')[0]}</span>
            <h1>Aap ka business kya hai?</h1>
            <p className="muted">Batain, hum aap ke liye categories, captions aur hashtags tayyar kar dete hain.</p>
            <div className="kit-grid">
              {KITS.filter((k) => k.id !== 'general').map((k, i) => (
                <Tilt as="button" key={k.id} className="kit-card" max={12} style={{ '--c': k.color, animationDelay: i * 0.05 + 's' }} onClick={() => choose(k)}>
                  <i className="kit-ico">{k.emoji}</i><b>{k.type}</b><span>{k.tagline}</span>
                </Tilt>
              ))}
            </div>
            <div className="onb-other">
              <input placeholder="Kuch aur? e.g. shoes, bags, flowers, tailoring…" value={other} onChange={(e) => setOther(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && other.trim() && useOther()} />
              <button className="btn btn-primary" disabled={!other.trim()} onClick={useOther}>Continue</button>
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="onb-step" key="s1">
            <div className="row" style={{ gap: 14 }}>
              <i className="kit-ico big" style={{ '--c': kit.color }}>{kit.emoji}</i>
              <div><h1 style={{ margin: 0 }}>{other.trim() && kit.id === 'general' ? other : kit.type}</h1><p className="muted" style={{ margin: 0 }}>Categories chunein jo aap bechte hain. Baad mein badal sakte hain.</p></div>
            </div>
            <div className="cat-pick">
              {kit.cats.map(([n, e], i) => (
                <button key={n} className={'cat3d' + (picked.includes(n) ? ' on' : '')} style={{ animationDelay: i * 0.05 + 's' }} onClick={() => toggle(n)}>
                  <i>{e}</i><b>{n}</b><span>{picked.includes(n) ? '✓ Added' : 'Tap to add'}</span>
                </button>
              ))}
            </div>
            <h3 style={{ marginTop: 22 }}>Ready captions for {user.business_name}</h3>
            <KitCaptions kit={kit} user={user} />
            <div className="row" style={{ justifyContent: 'space-between', marginTop: 18 }}>
              <button className="btn btn-ghost" onClick={() => setStep(0)}>← Change business</button>
              <button className="btn btn-primary btn-lg" onClick={finish} disabled={!picked.length}>Set up my shop ({picked.length}) →</button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
