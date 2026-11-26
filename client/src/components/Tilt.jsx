import { useRef } from 'react';

const canHover = () => typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

/* Wrap anything: it leans toward the mouse in 3D and shows a soft light glare. */
export function Tilt({ children, className = '', max = 9, as: Tag = 'div', style, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    if (!canHover()) return;
    const el = ref.current, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg');
    el.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg');
    el.style.setProperty('--gx', (px * 100).toFixed(0) + '%');
    el.style.setProperty('--gy', (py * 100).toFixed(0) + '%');
  };
  const leave = () => {
    const el = ref.current;
    ['--rx', '--ry'].forEach((v) => el.style.setProperty(v, '0deg'));
  };
  return <Tag ref={ref} className={'tilt ' + className} style={style} onPointerMove={move} onPointerLeave={leave} {...rest}>{children}<span className="glare" aria-hidden="true" /></Tag>;
}

/* A product picture floating on a pedestal. Moves with the mouse or a finger drag. */
export function Stage3D({ src, emoji, className = '' }) {
  const ref = useRef(null);
  const set = (x, y) => {
    const el = ref.current, r = el.getBoundingClientRect();
    const px = (x - r.left) / r.width - 0.5, py = (y - r.top) / r.height - 0.5;
    el.style.setProperty('--sy', (px * 36).toFixed(1) + 'deg');
    el.style.setProperty('--sx', (-py * 24).toFixed(1) + 'deg');
  };
  const reset = () => { ref.current.style.setProperty('--sy', '0deg'); ref.current.style.setProperty('--sx', '0deg'); };
  return (
    <div ref={ref} className={'stage ' + className} onPointerMove={(e) => set(e.clientX, e.clientY)} onPointerLeave={reset} onPointerUp={reset}>
      <span className="orb o1" /><span className="orb o2" /><span className="orb o3" />
      <div className="stage-float">
        <div className="stage-obj">
          <div className="stage-card">
            {src ? <img key={src} src={src} alt="" draggable="false" onError={(e) => e.currentTarget.remove()} /> : <span className="stage-emoji">{emoji}</span>}
          </div>
          <div className="stage-edge" />
        </div>
      </div>
      <div className="stage-pedestal" />
    </div>
  );
}
