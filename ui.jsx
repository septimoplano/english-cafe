// ui.jsx — Shared UI: KawaiiCat, Loader, Navbar, Modal, ProgressRing, Confetti, DarkToggle
const { useState, useEffect } = React;

// ── Kawaii Cat SVG mascot ──────────────────────────────────────────────────
function KawaiiCat({ size = 100, className = '' }) {
  return (
    <svg width={size} height={size * 1.08} viewBox="0 0 100 108" fill="none" className={className} aria-hidden="true">
      <path d="M22 44 L13 16 L38 38" fill="#FFDAE8"/>
      <path d="M78 44 L87 16 L62 38" fill="#FFDAE8"/>
      <path d="M24 42 L17 20 L36 37" fill="#FFB3C6" opacity="0.8"/>
      <path d="M76 42 L83 20 L64 37" fill="#FFB3C6" opacity="0.8"/>
      <circle cx="50" cy="60" r="36" fill="#FFF5F0"/>
      <circle cx="50" cy="60" r="36" fill="url(#headGrad)" opacity="0.3"/>
      <ellipse cx="37" cy="56" rx="7.5" ry="8.5" fill="#3D2C4E"/>
      <ellipse cx="63" cy="56" rx="7.5" ry="8.5" fill="#3D2C4E"/>
      <circle cx="40" cy="53" r="3.2" fill="white"/>
      <circle cx="66" cy="53" r="3.2" fill="white"/>
      <circle cx="36.5" cy="59" r="1.6" fill="white"/>
      <circle cx="62.5" cy="59" r="1.6" fill="white"/>
      <ellipse cx="50" cy="66" rx="3.2" ry="2.2" fill="#FFB3C6"/>
      <path d="M45.5 69 Q50 74.5 54.5 69" stroke="#7B6888" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
      <ellipse cx="27" cy="65" rx="7.5" ry="4.5" fill="#FFB3C6" opacity="0.4"/>
      <ellipse cx="73" cy="65" rx="7.5" ry="4.5" fill="#FFB3C6" opacity="0.4"/>
      <line x1="5"  y1="62" x2="40" y2="67" stroke="#C8B8D8" strokeWidth="1.1" strokeLinecap="round"/>
      <line x1="5"  y1="68" x2="40" y2="68" stroke="#C8B8D8" strokeWidth="1.1" strokeLinecap="round"/>
      <line x1="95" y1="62" x2="60" y2="67" stroke="#C8B8D8" strokeWidth="1.1" strokeLinecap="round"/>
      <line x1="95" y1="68" x2="60" y2="68" stroke="#C8B8D8" strokeWidth="1.1" strokeLinecap="round"/>
      <path d="M26 78 Q50 88 74 78" stroke="#FFB3C6" strokeWidth="5" strokeLinecap="round" fill="none"/>
      <path d="M43 82 L50 86 L57 82" fill="#E8609A"/>
      <circle cx="50" cy="83" r="2.5" fill="#FF8BB0"/>
      <ellipse cx="50" cy="96" rx="25" ry="14" fill="#FFF5F0"/>
      <ellipse cx="32" cy="106" rx="11" ry="7" fill="#FFDAE8"/>
      <ellipse cx="68" cy="106" rx="11" ry="7" fill="#FFDAE8"/>
      <circle cx="27" cy="107" r="2.2" fill="#FFB3C6" opacity="0.6"/>
      <circle cx="32" cy="109" r="2.2" fill="#FFB3C6" opacity="0.6"/>
      <circle cx="37" cy="107" r="2.2" fill="#FFB3C6" opacity="0.6"/>
      <circle cx="63" cy="107" r="2.2" fill="#FFB3C6" opacity="0.6"/>
      <circle cx="68" cy="109" r="2.2" fill="#FFB3C6" opacity="0.6"/>
      <circle cx="73" cy="107" r="2.2" fill="#FFB3C6" opacity="0.6"/>
      <path d="M73 90 Q92 72 84 52 Q80 43 76 50 Q76 60 79 68 Q84 78 73 90" fill="#FFDAE8"/>
      <defs>
        <radialGradient id="headGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFB3C6"/>
          <stop offset="100%" stopColor="#FFF5F0" stopOpacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  );
}

// ── Tiny inline cat for navbar ─────────────────────────────────────────────
function CatIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M9 18 L5 6 L17 15" fill="#FFDAE8"/>
      <path d="M31 18 L35 6 L23 15" fill="#FFDAE8"/>
      <circle cx="20" cy="24" r="15" fill="#FFF5F0"/>
      <ellipse cx="14.5" cy="22" rx="3.5" ry="4" fill="#3D2C4E"/>
      <ellipse cx="25.5" cy="22" rx="3.5" ry="4" fill="#3D2C4E"/>
      <circle cx="16" cy="21" r="1.5" fill="white"/>
      <circle cx="27" cy="21" r="1.5" fill="white"/>
      <ellipse cx="20" cy="26.5" rx="1.6" ry="1.1" fill="#FFB3C6"/>
      <path d="M17.5 28.5 Q20 31.5 22.5 28.5" stroke="#7B6888" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <ellipse cx="11" cy="26" rx="3.5" ry="2" fill="#FFB3C6" opacity="0.4"/>
      <ellipse cx="29" cy="26" rx="3.5" ry="2" fill="#FFB3C6" opacity="0.4"/>
    </svg>
  );
}

// ── Loader ─────────────────────────────────────────────────────────────────
function Loader() {
  const [dots, setDots] = useState('');
  useEffect(() => {
    const id = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 400);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="loader-overlay">
      <div className="loader-card">
        <div className="loader-cat-wrap">
          <KawaiiCat size={120} className="loader-cat" />
          <div className="loader-sparkles">
            {['✨','⭐','✨','💫','⭐'].map((s, i) => (
              <span key={i} className="loader-spark" style={{ '--i': i }}>{s}</span>
            ))}
          </div>
        </div>
        <div className="loader-title">English Café ☕</div>
        <div className="loader-sub">Cargando{dots}</div>
        <div className="loader-bar"><div className="loader-bar-fill"/></div>
      </div>
    </div>
  );
}

// ── Dark Mode Toggle ────────────────────────────────────────────────────────
function DarkToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('darkMode') === 'true');

  useEffect(() => {
    document.body.classList.toggle('dark-mode', dark);
    localStorage.setItem('darkMode', dark);
  }, [dark]);

  return (
    <button
      className="dark-toggle"
      onClick={() => setDark(d => !d)}
      title={dark ? 'Modo claro' : 'Modo oscuro'}
      aria-label="Cambiar tema"
    >
      {dark ? '☀️' : '🌙'}
    </button>
  );
}

// ── Navbar ─────────────────────────────────────────────────────────────────
function Navbar({ page, navigate }) {
  const tabs = [
    { id: 'home',     label: 'Inicio' },
    { id: 'contents', label: 'Contenidos' },
    { id: 'stats',    label: 'Mi Progreso' },
  ];
  const topPages = ['home','contents','stats'];
  if (!topPages.includes(page)) return null;
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={() => navigate('home')}>
          <CatIcon size={32} />
          <span className="navbar-brand">English Café</span>
          <span className="navbar-emoji">☕</span>
        </button>
        <div className="navbar-tabs">
          {tabs.map(t => (
            <button
              key={t.id}
              className={`navbar-tab ${page === t.id ? 'active' : ''}`}
              onClick={() => navigate(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <DarkToggle />
      </div>
    </nav>
  );
}

// ── Floating background decorations ───────────────────────────────────────
function FloatDecos() {
  const decos = ['🌸','⭐','✨','💫','🌟','🌸','⭐','💖','✨','🌷','🌟','💕'];
  return (
    <div className="float-decos" aria-hidden="true">
      {decos.map((d, i) => (
        <span key={i} className="float-deco" style={{ '--i': i, '--total': decos.length }}>{d}</span>
      ))}
    </div>
  );
}

// ── Modal ──────────────────────────────────────────────────────────────────
function Modal({ show, onClose, children, wide }) {
  useEffect(() => {
    if (show) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [show]);
  if (!show) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-box ${wide ? 'modal-wide' : ''}`} onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar">✕</button>
        {children}
      </div>
    </div>
  );
}

// ── Circular progress ring ─────────────────────────────────────────────────
function ProgressRing({ percent, size = 130, stroke = 11, color = '#E8609A', bg = '#F5E0EA' }) {
  const r    = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const off  = circ - (Math.min(percent, 100) / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', display: 'block' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={stroke}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)' }}/>
    </svg>
  );
}

// ── Confetti burst ─────────────────────────────────────────────────────────
function Confetti({ active }) {
  if (!active) return null;
  const pieces = Array.from({ length: 28 }, (_, i) => i);
  const colors = ['#FFB3C6','#B8EEF5','#FFE896','#E2D4F5','#C8F5DC','#FF8BB0'];
  return (
    <div className="confetti-container" aria-hidden="true">
      {pieces.map(i => (
        <div key={i} className="confetti-piece" style={{
          '--angle': `${(i / pieces.length) * 360}deg`,
          '--dist':  `${80 + Math.random() * 130}px`,
          '--delay': `${Math.random() * 0.4}s`,
          '--color': colors[i % colors.length],
          '--size':  `${6 + Math.random() * 9}px`,
        }}/>
      ))}
    </div>
  );
}

Object.assign(window, { KawaiiCat, CatIcon, Loader, Navbar, FloatDecos, Modal, ProgressRing, Confetti, DarkToggle });
