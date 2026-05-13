import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppTheme } from '../context/ThemeContext';

const USER = {
  name: 'Rahul Verma',
  id: 'AM84920',
  age: 28,
  height: "5'10\"",
  religion: 'Hindu',
  motherTongue: 'Hindi',
  caste: 'Rajput',
  diet: 'Vegetarian',
  profession: 'Software Architect',
  location: 'Bangalore, India',
  education: 'B.Tech, IIT Delhi',
  income: '₹ 20-25 Lakhs',
  bio: 'Ambitious, grounded person who values family and personal growth. Enjoy traveling, cooking, and deep conversations. Looking for a life partner who is compassionate and driven.',
  image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300'
};

const Profile = () => {
  const { theme: t } = useAppTheme();
  const [activeTab, setActiveTab] = useState('Details');
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', paddingBottom: 60 }}>
      
      {/* Banner & Header */}
      <div className="glass-panel" style={{ borderRadius: 40, padding: 40, marginBottom: 40, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: t.aura2, filter: 'blur(80px)', opacity: 0.3 }} />
        
        <div style={{ display: 'flex', gap: 40, alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div whileHover={{ scale: 1.05 }} style={{ position: 'relative' }}>
            <img src={USER.image} alt={USER.name} style={{ width: 180, height: 180, borderRadius: '50%', objectFit: 'cover', border: `4px solid ${t.borderActive}`, boxShadow: `0 20px 40px rgba(0,0,0,0.5)` }} />
            <div style={{ position: 'absolute', bottom: 10, right: 10, background: t.accent, width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.bg, border: `3px solid ${t.bg}` }}>
              📷
            </div>
          </motion.div>
          
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 700, color: t.text, margin: 0 }}>{USER.name}</h1>
              <span style={{ background: 'rgba(255,255,255,0.1)', border: `1px solid ${t.borderActive}`, color: t.text, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>
                ✦ Premium
              </span>
            </div>
            <p style={{ color: t.textSub, fontSize: 16, marginBottom: 16 }}>{USER.profession} · {USER.location} · {USER.id}</p>
            <p style={{ color: t.text, fontSize: 15, lineHeight: 1.6, maxWidth: 600 }}>{USER.bio}</p>
          </div>

          <div className="glass-panel" style={{ width: 200, padding: 24, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: t.textSub, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8 }}>Profile Energy</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, color: t.accent, lineHeight: 1 }}>82%</div>
            <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, marginTop: 16, overflow: 'hidden' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: '82%' }} transition={{ duration: 1.5, ease: 'easeOut' }} style={{ height: '100%', background: t.accent }} />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bento */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 40 }}>
        {[
          { icon: '💌', label: 'Interests Received', value: '42' },
          { icon: '👁️', label: 'Profile Views', value: '287' },
          { icon: '🔗', label: 'Connections', value: '8' },
          { icon: '⭐', label: 'Shortlists', value: '15' }
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-panel" style={{ padding: 32, borderRadius: 32, textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{stat.icon}</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: t.text, marginBottom: 4 }}>{stat.value}</div>
            <div style={{ fontSize: 13, color: t.textSub, textTransform: 'uppercase', letterSpacing: 1 }}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 32 }}>
        {['Details', 'Preferences', 'Activity'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '12px 32px', borderRadius: 30, fontSize: 15, fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s',
              background: activeTab === tab ? t.accent : 'rgba(255,255,255,0.05)',
              color: activeTab === tab ? t.bg : t.textSub,
              border: `1px solid ${activeTab === tab ? t.accent : t.borderActive}`,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="glass-panel"
          style={{ padding: 40, borderRadius: 40 }}
        >
          {activeTab === 'Details' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: t.text, margin: 0 }}>✦ Personal Essence</h3>
                <button onClick={() => setIsEditing(!isEditing)} style={{ background: 'transparent', border: `1px solid ${t.borderActive}`, color: t.text, padding: '8px 24px', borderRadius: 20, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
                  {isEditing ? 'Save Changes' : 'Edit Essence'}
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px 40px' }}>
                {[
                  { label: 'Age', value: `${USER.age} Years` },
                  { label: 'Height', value: USER.height },
                  { label: 'Religion', value: USER.religion },
                  { label: 'Mother Tongue', value: USER.motherTongue },
                  { label: 'Caste', value: USER.caste },
                  { label: 'Diet', value: USER.diet },
                  { label: 'Profession', value: USER.profession },
                  { label: 'Education', value: USER.education },
                  { label: 'Income', value: USER.income },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ fontSize: 11, color: t.textSub, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8 }}>{item.label}</div>
                    {isEditing ? (
                      <input type="text" defaultValue={item.value} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.borderActive}`, color: t.text, padding: '12px 16px', borderRadius: 12, outline: 'none' }} />
                    ) : (
                      <div style={{ fontSize: 16, fontWeight: 600, color: t.text }}>{item.value}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Preferences' && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: t.textSub }}>
              <div style={{ fontSize: 48, marginBottom: 20 }}>🔭</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: t.text, marginBottom: 8 }}>Partner Preferences</h3>
              <p>Configure the specific aura and resonance you are looking for.</p>
            </div>
          )}

          {activeTab === 'Activity' && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: t.textSub }}>
              <div style={{ fontSize: 48, marginBottom: 20 }}>⚡</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: t.text, marginBottom: 8 }}>Cosmic Activity</h3>
              <p>View who has resonated with your profile recently.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Profile;
