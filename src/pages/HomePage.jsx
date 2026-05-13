import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const TESTIMONIALS = [
  { id: 1, couple: 'Arun & Kavitha', image1: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200', image2: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&q=80&w=200', text: 'We found each other on Aura and got married within 8 months. The matching algorithm is incredible!', location: 'Bangalore', year: '2024' },
  { id: 2, couple: 'Vikram & Priya', image1: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', image2: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', text: 'Aura understood our family values. We\'re grateful for this beautiful platform!', location: 'Mumbai', year: '2024' },
  { id: 3, couple: 'Rahul & Sneha', image1: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', image2: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200', text: 'The horoscope matching feature was a game changer for our families. Highly recommend!', location: 'Delhi', year: '2025' },
];

const STATS = [
  { value: '50L+', label: 'Verified Profiles' },
  { value: '8L+', label: 'Successful Matches' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '150+', label: 'Communities' },
];

const FEATURES = [
  { icon: '🔒', title: 'Verified Profiles', desc: 'Every profile is manually verified with govt ID for complete safety and authenticity.' },
  { icon: '✨', title: 'AI Match Score', desc: 'Our algorithm analyzes 50+ compatibility factors to find your ideal partner.' },
  { icon: '🌟', title: 'Horoscope Match', desc: 'Integrated Kundli matching with detailed compatibility reports from expert astrologers.' },
  { icon: '💬', title: 'Private Messaging', desc: 'Secure, encrypted chat with voice note support and video calling for premium users.' },
  { icon: '🛡️', title: 'Privacy Controls', desc: 'Full control over who sees your photos and contact details. Block & report instantly.' },
  { icon: '🌏', title: 'Global Network', desc: 'Connect with compatible profiles across India and in 50+ countries worldwide.' },
];

const HomePage = () => {
  const navigate = useNavigate();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: '#0a0012', color: '#fff', overflowX: 'hidden' }}>

      {/* ——— NAVBAR ——— */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 60px', height: 72,
        background: 'rgba(10, 0, 18, 0.8)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(212,175,55,0.15)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: 'linear-gradient(135deg, #D4AF37, #C8960C)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: '#0a0012',
          }}>A</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 18, color: '#fff' }}>Aura</div>
            <div style={{ fontSize: 9, color: '#D4AF37', letterSpacing: 3, textTransform: 'uppercase', marginTop: -2 }}>Matrimony</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32, fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>
          {['Home', 'About', 'Plans', 'Success Stories'].map(item => (
            <span key={item} style={{ cursor: 'pointer', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#D4AF37'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
            >{item}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={() => navigate('/app')} style={{ background: 'none', border: '1px solid rgba(212,175,55,0.4)', color: '#D4AF37', borderRadius: 10, padding: '9px 22px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            Sign In
          </button>
          <button onClick={() => navigate('/app')} style={{ background: 'linear-gradient(135deg, #D4AF37, #C8960C)', border: 'none', color: '#0a0012', borderRadius: 10, padding: '9px 22px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            Register Free
          </button>
        </div>
      </nav>

      {/* ——— HERO ——— */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', paddingTop: 72 }}>
        {/* Animated Aura Background */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <div className="aura-blob" style={{ width: '60vw', height: '60vh', top: '-10%', left: '-10%', background: '#6D28D9', animationDelay: '0s' }} />
          <div className="aura-blob" style={{ width: '50vw', height: '50vh', bottom: '-10%', right: '-5%', background: '#DB2777', animationDelay: '-5s' }} />
          <div className="aura-blob" style={{ width: '40vw', height: '40vh', top: '30%', left: '30%', background: '#2563EB', animationDelay: '-10s' }} />
          {/* Noise overlay for texture */}
          <div style={{ position: 'absolute', inset: 0, background: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.05%22/%3E%3C/svg%3E")', mixBlendMode: 'overlay', pointerEvents: 'none' }} />
        </div>

        <div style={{ textAlign: 'center', maxWidth: 800, padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: 30, padding: '6px 18px', fontSize: 12, color: '#D4AF37', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 28 }}>
              ✦ Trusted by 50 Lakh+ families
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
            style={{ fontFamily: "'Playfair Display', serif", fontSize: 70, fontWeight: 700, lineHeight: 1.1, margin: '0 0 24px', background: 'linear-gradient(135deg, #fff 30%, #D4AF37 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Find Your Perfect<br />Life Partner
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
            style={{ fontSize: 18, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 42 }}>
            India's most trusted matrimony platform connecting hearts with the power of AI, cultural values, and Vedic astrology.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/app')}
              style={{ background: 'linear-gradient(135deg, #D4AF37, #C8960C)', border: 'none', color: '#0a0012', borderRadius: 14, padding: '16px 36px', fontSize: 16, fontWeight: 700, cursor: 'pointer', boxShadow: '0 8px 32px rgba(212,175,55,0.3)' }}>
              Start Your Journey ✦
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/app')}
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: 14, padding: '16px 36px', fontSize: 16, fontWeight: 600, cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
              Browse Profiles
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ——— STATS ——— */}
      <section style={{ padding: '60px 80px', background: 'rgba(212,175,55,0.04)', borderTop: '1px solid rgba(212,175,55,0.1)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32, maxWidth: 1100, margin: '0 auto' }}>
          {STATS.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: '#D4AF37', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 8 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ——— FEATURES ——— */}
      <section style={{ padding: '100px 80px', maxWidth: 1300, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 12, color: '#D4AF37', fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 14 }}>WHY CHOOSE AURA</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, margin: 0, color: '#fff' }}>Everything You Need to Find<br />Your Soulmate</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {FEATURES.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8, borderColor: 'rgba(212,175,55,0.5)' }}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 24, padding: '32px 28px', transition: 'all 0.3s' }}>
              <div style={{ fontSize: 36, marginBottom: 18 }}>{f.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 12 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ——— SUCCESS STORIES ——— */}
      <section style={{ padding: '100px 80px', background: 'rgba(212,175,55,0.03)', borderTop: '1px solid rgba(212,175,55,0.1)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 52 }}>
          <div style={{ fontSize: 12, color: '#D4AF37', fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 14 }}>REAL STORIES</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, margin: 0 }}>Couples Who Found Love</h2>
        </motion.div>
        <div style={{ display: 'flex', gap: 24, maxWidth: 1200, margin: '0 auto' }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={t.id}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: 32 }}>
              <div style={{ display: 'flex', gap: -12, marginBottom: 20 }}>
                <img src={t.image1} alt="" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '3px solid #D4AF37' }} />
                <img src={t.image2} alt="" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '3px solid #E91E8C', marginLeft: -12 }} />
                <div style={{ marginLeft: 14, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>{t.couple}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{t.location} · {t.year}</div>
                </div>
              </div>
              <div style={{ fontSize: 24, color: '#D4AF37', fontFamily: 'serif', marginBottom: 10, lineHeight: 1 }}>"</div>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, margin: 0 }}>{t.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ——— CTA ——— */}
      <section style={{ padding: '100px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: '#6D28D9', filter: 'blur(80px)', opacity: 0.3 }} />
        <div style={{ position: 'absolute', bottom: '20%', left: '10%', width: 300, height: 300, borderRadius: '50%', background: '#2563EB', filter: 'blur(80px)', opacity: 0.3 }} />
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="glass-panel"
          style={{ borderRadius: 40, padding: '80px 60px', maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, marginBottom: 18, color: '#fff' }}>
            Your Story Starts Here
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', marginBottom: 40, lineHeight: 1.7 }}>
            Join over 50 lakh families who trust Aura Matrimony to find their perfect match.
          </p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/app')}
            style={{ background: '#F8FAFC', border: 'none', color: '#05030A', borderRadius: 30, padding: '18px 48px', fontSize: 18, fontWeight: 700, cursor: 'pointer', boxShadow: '0 12px 40px rgba(0,0,0,0.4)' }}>
            Create Your Profile — It's Free
          </motion.button>
        </motion.div>
      </section>

      {/* ——— FOOTER ——— */}
      <footer style={{ padding: '40px 80px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", color: '#D4AF37', fontWeight: 600, fontSize: 16 }}>Aura Matrimony</div>
        <div>© 2025 Aura Matrimony. All rights reserved.</div>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy', 'Terms', 'Help'].map(item => <span key={item} style={{ cursor: 'pointer' }}>{item}</span>)}
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
