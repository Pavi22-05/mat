import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { useAppTheme } from '../context/ThemeContext';
import { PROFILES_DUMMY } from '../data/profiles';

// Magnetic Button Effect
const MagneticButton = ({ children, className, style, onClick }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.3);
    y.set(middleY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY, ...style }}
      className={className}
      whileTap={{ scale: 0.9 }}
    >
      {children}
    </motion.button>
  );
};

const gridMap = {
  hero: { gridColumn: 'span 2', gridRow: 'span 2' },
  tall: { gridColumn: 'span 1', gridRow: 'span 2' },
  wide: { gridColumn: 'span 2', gridRow: 'span 1' },
  square: { gridColumn: 'span 1', gridRow: 'span 1' }
};

const BentoCard = ({ profile, type, t, onAction }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', borderRadius: 32, overflow: 'hidden', cursor: 'pointer', height: '100%',
        boxShadow: hovered ? '0 30px 60px rgba(0,0,0,0.5)' : '0 10px 30px rgba(0,0,0,0.3)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <motion.img 
        src={profile.image} 
        alt={profile.name} 
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        animate={{ scale: hovered ? 1.05 : 1 }}
        transition={{ duration: 0.6 }}
      />
      
      {/* Dark Gradient Overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />

      {/* Info Content */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: type === 'hero' ? '40px' : '24px' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: type === 'hero' ? 42 : 24, fontWeight: 700, color: '#fff', marginBottom: 4, transform: hovered ? 'translateY(-10px)' : 'translateY(0)', transition: 'transform 0.4s ease' }}>
          {profile.name.split(' ')[0]}, <span style={{ color: t.accent }}>{profile.age}</span>
        </h2>
        <div style={{ fontSize: type === 'hero' ? 16 : 13, color: 'rgba(255,255,255,0.7)', transform: hovered ? 'translateY(-10px)' : 'translateY(0)', transition: 'transform 0.4s ease 0.05s' }}>
          {profile.profession} · {profile.location}
        </div>
      </div>

      {/* Quick Actions Overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'absolute', top: 20, right: 20, display: 'flex', gap: 12 }}
          >
            <MagneticButton onClick={(e) => { e.stopPropagation(); onAction(profile.id, 'pass'); }} className="glass-panel" style={{ width: 50, height: 50, borderRadius: '50%', color: '#fff', fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' }}>
              ✕
            </MagneticButton>
            <MagneticButton onClick={(e) => { e.stopPropagation(); onAction(profile.id, 'like'); }} className="glass-panel" style={{ width: 50, height: 50, borderRadius: '50%', color: t.accent, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: `1px solid ${t.accent}` }}>
              ♡
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Discover = () => {
  const { theme: t } = useAppTheme();
  const [profiles, setProfiles] = useState(PROFILES_DUMMY);

  const handleAction = (id) => {
    setProfiles(prev => prev.filter(p => p.id !== id));
  };

  // Define bento grid layout structure
  const getCardType = (index) => {
    const layout = ['hero', 'square', 'square', 'tall', 'wide', 'square'];
    return layout[index % layout.length];
  };

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 56, fontWeight: 700, color: t.text, margin: 0, lineHeight: 1.1 }}>
            Avant-Garde <br /> <span style={{ fontStyle: 'italic', color: t.accent }}>Discover</span>
          </h1>
        </div>
        <MagneticButton className="glass-panel" style={{ padding: '16px 32px', borderRadius: 30, color: t.text, fontSize: 16, fontWeight: 600, border: `1px solid ${t.borderActive}`, cursor: 'pointer' }}>
          Refine Filters ✨
        </MagneticButton>
      </div>

      {profiles.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridAutoRows: '250px',
          gap: 24
        }}>
          <AnimatePresence>
            {profiles.map((p, i) => {
              const type = getCardType(i);
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                  style={gridMap[type]}
                >
                  <BentoCard profile={p} type={type} t={t} onAction={handleAction} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: 100, textAlign: 'center', borderRadius: 40 }}>
          <div style={{ fontSize: 40, marginBottom: 20 }}>🌌</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: t.text, marginBottom: 12 }}>You have explored the cosmos.</h2>
          <p style={{ color: t.textSub, fontSize: 16 }}>No more profiles match your current resonance.</p>
        </div>
      )}
    </div>
  );
};

export default Discover;
