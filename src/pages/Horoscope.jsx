import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppTheme } from '../context/ThemeContext';

const Horoscope = () => {
  const { theme: t } = useAppTheme();
  const [partnerDetails, setPartnerDetails] = useState({
    name: 'Anjali Desai',
    dob: '1996-05-14',
    time: '14:30',
    place: 'Mumbai, India'
  });

  const [myDetails, setMyDetails] = useState({
    name: 'Rahul Verma',
    dob: '1994-08-22',
    time: '08:15',
    place: 'Bangalore, India'
  });

  const [matchScore, setMatchScore] = useState(null);

  const calculateMatch = () => {
    // Simulate API call
    setMatchScore(null);
    setTimeout(() => {
      setMatchScore({
        overall: 28,
        total: 36,
        varna: '1/1',
        vashya: '2/2',
        tara: '3/3',
        yoni: '3/4',
        grahaMaitri: '4/5',
        gana: '5/6',
        bकूट: '5/7',
        nadi: '5/8',
        conclusion: 'Highly Compatible. Excellent match for marriage.'
      });
    }, 1500);
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', paddingBottom: 40 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, color: t.text, margin: 0, lineHeight: 1.1 }}>
          <span style={{ fontStyle: 'italic', color: t.accent }}>Kundli</span> Resonance
        </h1>
        <p style={{ color: t.textSub, marginTop: 8, fontSize: 16 }}>Align your stars using Ashtakoot Guna Milan</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 40 }}>
        {/* My Details */}
        <div className="glass-panel" style={{ borderRadius: 32, padding: 32 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: t.text, margin: '0 0 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 16, color: t.accent }}>✦</span> Your Essence
          </h3>
          <div style={{ display: 'grid', gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Name</label>
              <input type="text" value={myDetails.name} readOnly style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px 20px', color: t.text, fontSize: 15, fontFamily: 'inherit' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Date of Birth</label>
                <input type="date" value={myDetails.dob} readOnly style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px 20px', color: t.text, fontSize: 15, fontFamily: 'inherit' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Time of Birth</label>
                <input type="time" value={myDetails.time} readOnly style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px 20px', color: t.text, fontSize: 15, fontFamily: 'inherit' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Place of Birth</label>
              <input type="text" value={myDetails.place} readOnly style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px 20px', color: t.text, fontSize: 15, fontFamily: 'inherit' }} />
            </div>
          </div>
        </div>

        {/* Partner Details */}
        <div className="glass-panel" style={{ borderRadius: 32, padding: 32 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: t.text, margin: '0 0 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 16, color: t.accent }}>✧</span> Partner Essence
          </h3>
          <div style={{ display: 'grid', gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Name</label>
              <input type="text" value={partnerDetails.name} onChange={e => setPartnerDetails({...partnerDetails, name: e.target.value})} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px 20px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none', transition: 'border 0.3s', ':focus': { borderColor: t.accent } }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Date of Birth</label>
                <input type="date" value={partnerDetails.dob} onChange={e => setPartnerDetails({...partnerDetails, dob: e.target.value})} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px 20px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Time of Birth</label>
                <input type="time" value={partnerDetails.time} onChange={e => setPartnerDetails({...partnerDetails, time: e.target.value})} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px 20px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Place of Birth</label>
              <input type="text" value={partnerDetails.place} onChange={e => setPartnerDetails({...partnerDetails, place: e.target.value})} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px 20px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none' }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 50 }}>
        <motion.button 
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={calculateMatch}
          className="glass-panel"
          style={{ background: t.text, color: t.bg, border: 'none', borderRadius: 30, padding: '18px 48px', fontSize: 18, fontWeight: 700, cursor: 'pointer', boxShadow: `0 10px 30px rgba(0,0,0,0.5)` }}
        >
          Discover Resonance ✦
        </motion.button>
      </div>

      {/* Results */}
      {matchScore && (
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ borderRadius: 40, padding: 48, overflow: 'hidden', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -100, right: -100, width: 300, height: 300, borderRadius: '50%', background: t.accent, filter: 'blur(80px)', opacity: 0.4 }} />
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 48, marginBottom: 48 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', width: 160, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="80" cy="80" r="72" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
                  <circle cx="80" cy="80" r="72" fill="none" stroke={t.accent} strokeWidth="12" strokeDasharray="452" strokeDashoffset={452 - (452 * matchScore.overall) / 36} style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.4, 0, 0.2, 1)' }} strokeLinecap="round" />
                </svg>
                <div style={{ position: 'absolute' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, color: t.text, lineHeight: 1 }}>{matchScore.overall}</div>
                  <div style={{ fontSize: 14, color: t.textSub, letterSpacing: 2, textTransform: 'uppercase', marginTop: 4 }}>out of 36</div>
                </div>
              </div>
            </div>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, color: t.text, margin: '0 0 12px' }}>Perfect Harmony!</h2>
              <p style={{ color: t.textSub, fontSize: 18, margin: 0, lineHeight: 1.6, maxWidth: 500 }}>{matchScore.conclusion}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {[
              { label: 'Varna', value: matchScore.varna, desc: 'Work Compatibility' },
              { label: 'Vashya', value: matchScore.vashya, desc: 'Dominance' },
              { label: 'Tara', value: matchScore.tara, desc: 'Destiny' },
              { label: 'Yoni', value: matchScore.yoni, desc: 'Intimacy' },
              { label: 'Graha Maitri', value: matchScore.grahaMaitri, desc: 'Mental Compatibility' },
              { label: 'Gana', value: matchScore.gana, desc: 'Temperament' },
              { label: 'Bhakoot', value: matchScore.bकूट, desc: 'Family Welfare' },
              { label: 'Nadi', value: matchScore.nadi, desc: 'Health & Genes' },
            ].map((k, i) => (
              <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${t.borderActive}`, borderRadius: 24, padding: 20 }}>
                <div style={{ fontSize: 11, color: t.textSub, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8 }}>{k.label}</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: t.text, marginBottom: 6, fontFamily: "'Playfair Display', serif" }}>{k.value}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{k.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Horoscope;
