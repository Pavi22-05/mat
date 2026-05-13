import React from 'react';
import { motion } from 'framer-motion';
import { useAppTheme } from '../context/ThemeContext';
import { PROFILES_DUMMY } from '../data/profiles';

const NEW_MATCHES = PROFILES_DUMMY.slice(0, 4);

const Messages = () => {
  const { theme: t } = useAppTheme();

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, color: t.text, margin: 0, lineHeight: 1.1 }}>
          Your <span style={{ fontStyle: 'italic', color: t.accent }}>Matches</span>
        </h1>
        <p style={{ color: t.textSub, marginTop: 8, fontSize: 16 }}>Profiles that resonate with your aura.</p>
      </div>

      {/* New Matches Horizontal Scroll */}
      <div className="glass-panel" style={{
        borderRadius: 32, padding: '32px', marginBottom: 40,
      }}>
        <div style={{ fontSize: 12, color: t.textSub, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, marginBottom: 24 }}>
          ✦ New Sparks ({NEW_MATCHES.length})
        </div>
        <div style={{ display: 'flex', gap: 24, overflowX: 'auto', paddingBottom: 16 }}>
          {NEW_MATCHES.map(p => (
            <motion.div
              key={p.id}
              whileHover={{ y: -8, scale: 1.05 }}
              style={{ flexShrink: 0, textAlign: 'center', cursor: 'pointer', position: 'relative' }}
            >
              <div style={{ position: 'relative', marginBottom: 12 }}>
                <img
                  src={p.image}
                  alt={p.name}
                  style={{
                    width: 100, height: 100, borderRadius: '50%', objectFit: 'cover',
                    border: `4px solid ${t.borderActive}`,
                    boxShadow: `0 10px 30px rgba(0,0,0,0.5)`,
                  }}
                />
                <div style={{
                  position: 'absolute', bottom: 0, right: 0, width: 28, height: 28,
                  borderRadius: '50%', background: t.accent,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, border: `2px solid ${t.bg}`, color: t.bg
                }}>✨</div>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: t.text }}>{p.name.split(' ')[0]}</div>
              <div style={{ fontSize: 12, color: t.textSub }}>{p.age} • {p.location}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* All Matches Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
        {PROFILES_DUMMY.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 100 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass-panel"
            style={{
              position: 'relative',
              borderRadius: 32, overflow: 'hidden', cursor: 'pointer',
              padding: 16,
              display: 'flex', flexDirection: 'column', gap: 16
            }}
          >
            <div style={{ position: 'relative', height: 260, borderRadius: 24, overflow: 'hidden' }}>
              <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)',
              }} />
              
              {/* Match Score Badge */}
              <div style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(20px)', color: '#fff', borderRadius: 20, padding: '6px 14px', fontSize: 12, fontWeight: 700, border: '1px solid rgba(255,255,255,0.2)' }}>
                92% Resonance
              </div>

              <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
                <div style={{ color: '#fff', fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{p.name.split(' ')[0]}, {p.age}</div>
                <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                  <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: t.accent, boxShadow: `0 0 10px ${t.accent}` }} /> 
                  {p.location}
                </div>
              </div>
            </div>
            
            <div style={{ padding: '0 8px 8px 8px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontSize: 14, color: t.textSub }}>{p.profession} • {p.education}</div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
                <button style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 20, padding: '12px 0', color: t.text, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', '&:hover': { background: 'rgba(255,255,255,0.1)' } }}>
                  View Aura
                </button>
                <button style={{ width: 44, height: 44, background: t.accent, border: 'none', borderRadius: '50%', color: t.bg, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: `0 4px 20px ${t.accent}66` }}>
                  ♡
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Messages;
