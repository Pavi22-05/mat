import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppTheme } from '../context/ThemeContext';
import { PROFILES_DUMMY } from '../data/profiles';

const Search = () => {
  const { theme: t } = useAppTheme();
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setResults(PROFILES_DUMMY);
      setIsSearching(false);
    }, 1200);
  };

  return (
    <div style={{ paddingBottom: 40 }}>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, color: t.text, margin: 0, lineHeight: 1.1 }}>
          <span style={{ fontStyle: 'italic', color: t.accent }}>Deep</span> Search
        </h1>
        <p style={{ color: t.textSub, marginTop: 8, fontSize: 16 }}>Locate specific profiles across the aura network.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 40 }}>
        {/* Search Form Sidebar */}
        <div className="glass-panel" style={{ borderRadius: 32, padding: 32, height: 'fit-content' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: t.text, margin: '0 0 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 16, color: t.accent }}>✦</span> Parameters
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Age Range</label>
              <div style={{ display: 'flex', gap: 12 }}>
                <select style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none' }}>
                  <option style={{ background: '#000' }}>18</option><option style={{ background: '#000' }}>20</option><option style={{ background: '#000' }}>24</option>
                </select>
                <span style={{ display: 'flex', alignItems: 'center', color: t.textSub }}>to</span>
                <select style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none' }}>
                  <option style={{ background: '#000' }}>30</option><option style={{ background: '#000' }}>35</option><option style={{ background: '#000' }}>40</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Religion</label>
              <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none' }}>
                <option style={{ background: '#000' }}>Any</option><option style={{ background: '#000' }}>Hindu</option><option style={{ background: '#000' }}>Muslim</option><option style={{ background: '#000' }}>Christian</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Mother Tongue</label>
              <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none' }}>
                <option style={{ background: '#000' }}>Any</option><option style={{ background: '#000' }}>Hindi</option><option style={{ background: '#000' }}>Telugu</option><option style={{ background: '#000' }}>Tamil</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Marital Status</label>
              <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none' }}>
                <option style={{ background: '#000' }}>Any</option><option style={{ background: '#000' }}>Never Married</option><option style={{ background: '#000' }}>Divorced</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: t.textSub, marginBottom: 8 }}>Keyword Search</label>
              <input placeholder="e.g. Doctor, IIT, NRI" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, borderRadius: 16, padding: '14px', color: t.text, fontSize: 15, fontFamily: 'inherit', outline: 'none', transition: 'border 0.3s', ':focus': { borderColor: t.accent } }} />
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleSearch}
              style={{ background: t.text, color: t.bg, border: 'none', borderRadius: 20, padding: '16px', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
            >
              {isSearching ? 'Scanning...' : 'Initiate Search ✦'}
            </motion.button>
          </div>
        </div>

        {/* Results Area */}
        <div>
          {results.length === 0 && !isSearching ? (
            <div className="glass-panel" style={{ textAlign: 'center', padding: '120px 0', borderRadius: 40, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: 64, marginBottom: 24 }}>🔭</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: t.text, marginBottom: 8 }}>Awaiting Parameters</div>
              <p style={{ fontSize: 16, color: t.textSub, maxWidth: 300 }}>Set your criteria on the left to begin scanning the network.</p>
            </div>
          ) : isSearching ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 24 }}>
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} style={{ height: 320, background: 'rgba(255,255,255,0.05)', borderRadius: 24, border: `1px solid ${t.borderActive}`, animation: 'pulse 1.5s infinite' }} />
              ))}
            </div>
          ) : (
            <div>
              <div style={{ fontSize: 14, color: t.textSub, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 24 }}>
                <span style={{ color: t.accent }}>✦</span> Found <strong style={{ color: t.text }}>{results.length} Profiles</strong>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 24 }}>
                {results.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="glass-panel"
                    style={{ borderRadius: 24, overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                  >
                    <div style={{ height: 240, position: 'relative' }}>
                      <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }} />
                      <div style={{ position: 'absolute', bottom: 16, left: 16 }}>
                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#fff' }}>{p.name.split(' ')[0]}, {p.age}</div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>{p.location}</div>
                      </div>
                    </div>
                    <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div style={{ fontSize: 13, color: t.textSub, marginBottom: 16 }}>{p.profession} • {p.education}</div>
                      <button style={{ width: '100%', background: 'transparent', border: `1px solid ${t.borderActive}`, color: t.text, padding: '10px 0', borderRadius: 16, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s', ':hover': { background: 'rgba(255,255,255,0.05)' } }}>
                        View Profile
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
