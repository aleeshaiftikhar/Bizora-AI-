/* Friendly 3D-style characters for the login page.
   Girl for ladies, boy for gents. Pure SVG, so no image files are needed. */

const Phone = ({ x, y, rot, body, cam }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="0" y="0" width="52" height="92" rx="12" fill={body} />
    <rect x="4" y="4" width="44" height="84" rx="9" fill="rgba(255,255,255,.18)" />
    <rect x="7" y="8" width="20" height="22" rx="7" fill={cam} />
    <circle cx="13" cy="15" r="3.2" fill="#2b2547" /><circle cx="21" cy="15" r="3.2" fill="#2b2547" /><circle cx="17" cy="23" r="3.2" fill="#2b2547" />
  </g>
);

const Eyes = ({ iris = '#4a2c1d' }) => (
  <g>
    {[150, 210].map((cx) => (
      <g key={cx}>
        <ellipse cx={cx} cy="104" rx="11" ry="13" fill={iris} />
        <ellipse cx={cx} cy="106" rx="7" ry="8" fill="#1d1020" opacity=".55" />
        <circle cx={cx - 3.5} cy="98" r="4.4" fill="#fff" /><circle cx={cx + 4} cy="110" r="2" fill="#fff" opacity=".9" />
      </g>
    ))}
  </g>
);

export function Girl({ view = '0 0 360 250', phone = true, className = 'char-svg' }) {
  return (
    <svg viewBox={view} className={className} role="img" aria-label="Smiling girl holding a phone">
      <defs>
        <linearGradient id="gHood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9c7ff" /><stop offset="1" stopColor="#a98ef0" /></linearGradient>
        <linearGradient id="gHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5238" /><stop offset="1" stopColor="#5b3222" /></linearGradient>
        <radialGradient id="gSkin" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ffe6d2" /><stop offset="1" stopColor="#f6bf9d" /></radialGradient>
      </defs>
      <ellipse cx="190" cy="40" rx="30" ry="28" fill="url(#gHair)" /><ellipse cx="190" cy="40" rx="30" ry="28" fill="none" stroke="#6e3f2a" strokeWidth="3" strokeDasharray="6 8" opacity=".5" />
      <path d="M118 58 Q180 8 244 58 Q276 120 262 178 L98 178 Q84 120 118 58Z" fill="url(#gHair)" />
      <path d="M44 250 C44 188 100 156 180 156 C260 156 316 188 316 250Z" fill="url(#gHood)" />
      <path d="M126 160 Q180 196 234 160 Q214 186 180 190 Q146 186 126 160Z" fill="#8f72e0" opacity=".55" />
      <path d="M150 178 L146 232 M210 178 L214 232" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".85" />
      <rect x="164" y="138" width="32" height="30" rx="14" fill="#f2b896" />
      <ellipse cx="180" cy="100" rx="64" ry="60" fill="url(#gSkin)" />
      <path d="M116 96 Q122 44 180 40 Q240 44 244 96 Q214 62 180 66 Q146 62 116 96Z" fill="url(#gHair)" />
      <path d="M116 96 Q104 128 116 160 Q96 140 100 100Z M244 96 Q256 128 244 160 Q264 140 260 100Z" fill="url(#gHair)" />
      <path d="M142 86 Q150 80 160 85 M200 85 Q210 80 218 86" stroke="#5b3222" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <Eyes />
      <ellipse cx="136" cy="126" rx="12" ry="7" fill="#ff9aa8" opacity=".5" /><ellipse cx="224" cy="126" rx="12" ry="7" fill="#ff9aa8" opacity=".5" />
      <path d="M168 130 Q180 142 192 130" stroke="#c4565f" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M178 118 q2 3 4 0" stroke="#d99b7d" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="119" cy="118" r="4" fill="#ffd36e" />
      {phone && <><g className="char-phone"><Phone x="236" y="132" rot="12" body="#b9a3f5" cam="#d9ccfb" /></g>
      <ellipse cx="244" cy="196" rx="20" ry="14" fill="#f6bf9d" /></>}
      <path d="M62 250 Q60 200 110 190 L120 250Z" fill="#c4b0f7" opacity=".6" />
    </svg>
  );
}

export function Boy({ view = '0 0 360 250', phone = true, className = 'char-svg' }) {
  return (
    <svg viewBox={view} className={className} role="img" aria-label="Smiling boy holding a phone">
      <defs>
        <linearGradient id="bHood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fd1ff" /><stop offset="1" stopColor="#3b82f6" /></linearGradient>
        <linearGradient id="bHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2a2a" /><stop offset="1" stopColor="#1f1717" /></linearGradient>
        <radialGradient id="bSkin" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ffe0c8" /><stop offset="1" stopColor="#efb48e" /></radialGradient>
      </defs>
      <path d="M44 250 C44 188 100 156 180 156 C260 156 316 188 316 250Z" fill="url(#bHood)" />
      <path d="M122 160 Q180 200 238 160 Q216 190 180 194 Q144 190 122 160Z" fill="#2f66d6" opacity=".55" />
      <path d="M150 180 L146 234 M210 180 L214 234" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".85" />
      <rect x="164" y="138" width="32" height="30" rx="14" fill="#e9a982" />
      <ellipse cx="116" cy="106" rx="9" ry="14" fill="#efb48e" /><ellipse cx="244" cy="106" rx="9" ry="14" fill="#efb48e" />
      <ellipse cx="180" cy="100" rx="62" ry="60" fill="url(#bSkin)" />
      <path d="M114 98 Q108 40 176 34 Q250 34 248 98 Q238 66 212 62 Q180 80 140 66 Q122 74 114 98Z" fill="url(#bHair)" />
      <path d="M150 28 Q168 6 196 22 Q176 20 164 34Z" fill="url(#bHair)" />
      <path d="M140 86 Q150 81 162 85 M198 85 Q210 81 220 86" stroke="#2a1d1d" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <Eyes iris="#3a2418" />
      <ellipse cx="134" cy="127" rx="11" ry="6.5" fill="#ff9a8f" opacity=".42" /><ellipse cx="226" cy="127" rx="11" ry="6.5" fill="#ff9a8f" opacity=".42" />
      <path d="M166 129 Q180 144 194 129" stroke="#b44f4f" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M178 118 q2 3 4 0" stroke="#d0916f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M96 100 Q96 20 180 18 Q264 20 264 100" stroke="#2f3a63" strokeWidth="9" fill="none" strokeLinecap="round" />
      <rect x="84" y="92" width="22" height="38" rx="11" fill="#4b5a99" /><rect x="254" y="92" width="22" height="38" rx="11" fill="#4b5a99" />
      {phone && <><g className="char-phone"><Phone x="236" y="132" rot="12" body="#7aa7f7" cam="#cfe0ff" /></g>
      <ellipse cx="244" cy="196" rx="20" ry="14" fill="#efb48e" /></>}
      <path d="M62 250 Q60 200 110 190 L120 250Z" fill="#6aaef5" opacity=".6" />
    </svg>
  );
}

/* Round profile picture: just the face and shoulders */
export function Avatar({ gender }) {
  const C = gender === 'boy' ? Boy : Girl;
  return <span className="avatar-face"><C view="84 6 192 192" phone={false} className="avatar-svg" /></span>;
}
