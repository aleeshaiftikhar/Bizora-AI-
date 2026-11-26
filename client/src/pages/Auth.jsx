import { useState } from 'react';
import api from '../api.js';
import { useApp } from '../context.jsx';
import { BusyButton, ErrorBox } from '../components/ui.jsx';
import { Boy, Girl } from '../components/Characters.jsx';
import { BUSINESS_TYPES, formObj } from '../utils.js';
import { getGender, setGender as saveGender } from '../gender.js';

export default function Auth({ mode }) {
  const reg = mode === 'register';
  const { signIn } = useApp();
  const [error, setError] = useState('');
  const [gender, setGender] = useState(getGender);
  const [show, setShow] = useState(false);
  const boy = gender === 'boy';

  const pick = (g) => { setGender(g); saveGender(g); };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const r = await api.post(reg ? '/auth/register' : '/auth/login', formObj(e.target));
      signIn(r.token, r.user);
      window.location.hash = '#/dashboard';
    } catch (err) { setError(err.message); }
  };

  return (
    <div className={'auth2 ' + (boy ? 'is-boy' : 'is-girl')}>
      <div className="a2-deco" aria-hidden="true">
        <span className="d d1">{boy ? '💬' : '💬'}</span><span className="d d2">🔒</span><span className="d d3">✅</span>
        <span className="d d4">✦</span><span className="d d5">✦</span>
        <span className="plant pl">🪴</span><span className="plant pr">🪴</span>
      </div>

      <div className="a2-wrap">
        <div className="a2-char" key={gender}>
          <span className="bubble" aria-hidden="true">{boy ? '👤' : '👩'}</span>
          {boy ? <Boy /> : <Girl />}
        </div>

        <div className="a2-card" key={mode}>
          <a className="a2-brand" href="#/"><span className="brand-logo">B</span> Bizora AI</a>
          <h1>{reg ? 'Create account' : 'Welcome Back!'}</h1>
          <p className="a2-sub">{reg ? 'Set up your business in under a minute' : 'Login to continue'}</p>

          <div className="a2-who" role="radiogroup" aria-label="I am">
            <button type="button" role="radio" aria-checked={!boy} className={!boy ? 'on' : ''} onClick={() => pick('girl')}>👧 Lady</button>
            <button type="button" role="radio" aria-checked={boy} className={boy ? 'on' : ''} onClick={() => pick('boy')}>👦 Gent</button>
          </div>

          <ErrorBox>{error}</ErrorBox>
          <form onSubmit={submit} noValidate>
            {reg && (
              <div className="a2-reg">
                <div className="a2-field"><i>🙂</i><input name="name" placeholder="Your name" /></div>
                <div className="a2-field"><i>🛍️</i><input name="business_name" placeholder="Business name" /></div>
                <div className="a2-field"><i>🏷️</i><select name="business_type">{BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
                <div className="a2-field"><i>📱</i><input name="phone" placeholder="Phone / WhatsApp" /></div>
                <div className="a2-field"><i>📍</i><input name="city" placeholder="City" /></div>
              </div>
            )}
            <div className="a2-field"><i>👤</i><input name="email" type="email" placeholder="Email" autoComplete="email" /></div>
            <div className="a2-field">
              <i>🔒</i>
              <input name="password" type={show ? 'text' : 'password'} placeholder={reg ? 'Password (6+ characters)' : 'Password'} autoComplete={reg ? 'new-password' : 'current-password'} />
              <button type="button" className="eye" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? '🙈' : '👁️'}</button>
            </div>
            {!reg && <div className="a2-forgot"><a href="#/login" onClick={(e) => e.preventDefault()}>Forgot Password?</a></div>}
            <BusyButton type="submit" className="a2-btn">{reg ? 'Create account' : 'Login'}</BusyButton>
          </form>

          <p className="a2-switch">
            {reg ? <>Already have an account? <a href="#/login">Login</a></> : <>Don't have an account? <a href="#/register">Sign Up</a></>}
          </p>
          <p className="a2-back"><a href="#/">← Back to home</a></p>
        </div>
      </div>
    </div>
  );
}
