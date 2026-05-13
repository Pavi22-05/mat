import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppTheme } from '../context/ThemeContext';

const NAV = [
  { label: 'Discover', path: '/app/discover', icon: '✦' },
  { label: 'Search', path: '/app/search', icon: '⌕' },
  { label: 'Matches', path: '/app/matches', icon: '♡' },
  { label: 'Messages', path: '/app/messages', icon: '✉' },
  { label: 'Profile', path: '/app/profile', icon: '◎' },
];

const ThemeSwitcher = ({ t }) => {
  const { themes, currentTheme, setCurrentTheme } = useAppTheme();
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        className="glass-panel"
        style={{
          color: t.text, borderRadius: 30, padding: '10px 20px', cursor: 'pointer',
          fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8,
          border: `1px solid ${t.borderActive}`,
        }}
      >
        <span>{themes[currentTheme].emoji}</span>
        {themes[currentTheme].name}
      </button>
      
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="glass-panel"
            style={{
              position: 'absolute', top: '120%', right: 0, zIndex: 9999,
              borderRadius: 20, padding: 8, minWidth: 200,
              display: 'flex', flexDirection: 'column', gap: 4,
            }}
          >
            {Object.entries(themes).map(([key, th]) => (
              <button
                key={key}
                onClick={() => { setCurrentTheme(key); setOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  background: currentTheme === key ? 'rgba(255,255,255,0.1)' : 'transparent',
                  border: 'none', borderRadius: 12, padding: '12px 16px',
                  cursor: 'pointer', color: currentTheme === key ? t.accent : t.textSub,
                  fontWeight: currentTheme === key ? 700 : 500,
                  fontSize: 14, textAlign: 'left', transition: 'all 0.2s',
                }}
              >
                <span style={{ fontSize: 18 }}>{th.emoji}</span>
                {th.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme: t } = useAppTheme();

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', background: t.bg, transition: 'background 1s ease' }}>
      
      {/* Animated Aura Background */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
        <div className="aura-blob" style={{ width: '60vw', height: '60vh', top: '-10%', left: '-10%', background: t.aura1, animationDelay: '0s' }} />
        <div className="aura-blob" style={{ width: '50vw', height: '50vh', bottom: '-10%', right: '-5%', background: t.aura2, animationDelay: '-5s' }} />
        <div className="aura-blob" style={{ width: '40vw', height: '40vh', top: '30%', left: '30%', background: t.aura3, animationDelay: '-10s' }} />
        {/* Noise overlay for texture */}
        <div style={{ position: 'absolute', inset: 0, background: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.05%22/%3E%3C/svg%3E")', mixBlendMode: 'overlay', pointerEvents: 'none' }} />
      </div>

      {/* Main Content Area */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        
        {/* Floating Top Nav / Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '32px 48px', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="glass-panel" style={{ width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: t.text }}>A</div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: t.text, letterSpacing: 1 }}>AURA</div>
              <div style={{ fontSize: 9, color: t.accent, letterSpacing: 4, textTransform: 'uppercase' }}>Avant-Garde</div>
            </div>
          </div>
          
          <ThemeSwitcher t={t} />
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '0 48px 120px 48px' }}>
          <Outlet />
        </main>

        {/* Floating Dynamic Island Dock */}
        <div style={{ position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 100 }}>
          <div className="glass-panel" style={{ display: 'flex', gap: 8, padding: '8px', borderRadius: 40, border: `1px solid ${t.borderActive}` }}>
            {NAV.map(({ label, path, icon }) => {
              const active = location.pathname.startsWith(path);
              return (
                <button
                  key={path}
                  onClick={() => navigate(path)}
                  style={{
                    position: 'relative', display: 'flex', alignItems: 'center', gap: active ? 10 : 0,
                    padding: active ? '12px 24px' : '12px 16px',
                    background: 'transparent', border: 'none', borderRadius: 30, cursor: 'pointer',
                    color: active ? t.text : t.textSub,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {active && (
                    <motion.div layoutId="dock-bubble" style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.1)', borderRadius: 30, border: `1px solid ${t.borderActive}` }} />
                  )}
                  <span style={{ fontSize: 20, position: 'relative', zIndex: 1 }}>{icon}</span>
                  {active && <span style={{ fontSize: 14, fontWeight: 600, position: 'relative', zIndex: 1 }}>{label}</span>}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Layout;
