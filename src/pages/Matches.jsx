import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppTheme } from '../context/ThemeContext';

const CONNECTIONS = [
  { id: 1, name: 'Anjali Desai', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', lastMessage: 'That sounds wonderful! 🌸', time: '10:30 AM', unread: 2, online: true },
  { id: 2, name: 'Priya Sharma', image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&q=80&w=200', lastMessage: 'We should plan to meet soon.', time: 'Yesterday', unread: 0, online: false },
  { id: 3, name: 'Sneha Reddy', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200', lastMessage: 'Thanks for the lovely message!', time: 'Mon', unread: 0, online: true },
];

const CHAT_HISTORY = {
  1: [
    { sender: 'them', text: 'Hi Rahul! Thanks for showing interest in my profile. 😊', time: '10:12 AM' },
    { sender: 'me', text: 'Hi Anjali! I found your profile very impressive. Your work in marketing is inspiring.', time: '10:15 AM' },
    { sender: 'them', text: 'That sounds wonderful! 🌸', time: '10:30 AM' },
  ],
  2: [
    { sender: 'them', text: 'Hello! Nice to connect here.', time: '9:00 AM' },
    { sender: 'me', text: 'Hi Priya! Great to meet you. I loved reading about your work.', time: '9:05 AM' },
    { sender: 'them', text: 'We should plan to meet soon.', time: '9:20 AM' },
  ],
  3: [
    { sender: 'me', text: 'Hi Sneha! Your profile stood out to me.', time: 'Mon 11:00 AM' },
    { sender: 'them', text: 'Thanks for the lovely message!', time: 'Mon 11:30 AM' },
  ],
};

const Matches = () => {
  const { theme: t } = useAppTheme();
  const [activeChat, setActiveChat] = useState(CONNECTIONS[0]);
  const [input, setInput] = useState('');
  const [chatHistories, setChatHistories] = useState(CHAT_HISTORY);

  const sendMessage = () => {
    if (!input.trim()) return;
    setChatHistories(prev => ({
      ...prev,
      [activeChat.id]: [...(prev[activeChat.id] || []), { sender: 'me', text: input.trim(), time: 'Now' }],
    }));
    setInput('');
  };

  const messages = chatHistories[activeChat.id] || [];

  return (
    <div style={{ height: 'calc(100vh - 136px)', display: 'flex', gap: 20 }}>
      {/* Left: Connection List */}
      <div style={{
        width: 320, flexShrink: 0, display: 'flex', flexDirection: 'column',
        background: t.card, backdropFilter: 'blur(20px)',
        border: `1px solid ${t.border}`, borderRadius: 24, overflow: 'hidden',
      }}>
        <div style={{ padding: '20px 20px 12px', borderBottom: `1px solid ${t.border}` }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: t.text, margin: 0, fontSize: 20 }}>Connections</h2>
          <p style={{ color: t.textSub, fontSize: 12, margin: '4px 0 0' }}>{CONNECTIONS.length} active conversations</p>
        </div>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {CONNECTIONS.map((c) => (
            <motion.div
              key={c.id}
              whileHover={{ backgroundColor: t.cardHover }}
              onClick={() => setActiveChat(c)}
              style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px',
                cursor: 'pointer',
                borderLeft: `4px solid ${activeChat.id === c.id ? t.accent : 'transparent'}`,
                background: activeChat.id === c.id ? t.navActive : 'transparent',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <img src={c.image} alt={c.name} style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${activeChat.id === c.id ? t.accent : t.border}` }} />
                {c.online && <span style={{ position: 'absolute', bottom: 2, right: 2, width: 10, height: 10, borderRadius: '50%', background: '#22C55E', border: '2px solid white' }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 14, fontWeight: c.unread ? 700 : 500, color: t.text }}>{c.name}</span>
                  <span style={{ fontSize: 11, color: t.textSub }}>{c.time}</span>
                </div>
                <div style={{ fontSize: 12, color: t.textSub, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {c.lastMessage}
                </div>
              </div>
              {c.unread > 0 && (
                <span style={{ background: t.accent, color: t.buttonText, borderRadius: 8, padding: '2px 7px', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{c.unread}</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right: Chat Panel */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        background: t.card, backdropFilter: 'blur(20px)',
        border: `1px solid ${t.border}`, borderRadius: 24, overflow: 'hidden',
      }}>
        {/* Chat Header */}
        <div style={{
          padding: '16px 24px', borderBottom: `1px solid ${t.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: t.sidebar, backdropFilter: 'blur(20px)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img src={activeChat.image} alt={activeChat.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${t.accent}` }} />
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: t.text }}>{activeChat.name}</div>
              <div style={{ fontSize: 12, color: activeChat.online ? '#22C55E' : t.textSub }}>
                {activeChat.online ? '● Online' : 'Last seen yesterday'}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {['📞', '📹', '⋯'].map(icon => (
              <button key={icon} style={{ background: t.accentSoft, border: `1px solid ${t.border}`, borderRadius: 12, padding: '8px 12px', color: t.text, cursor: 'pointer', fontSize: 16 }}>
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ display: 'flex', justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start' }}
            >
              <div style={{
                maxWidth: '65%', padding: '12px 16px',
                borderRadius: msg.sender === 'me' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: msg.sender === 'me' ? t.buttonBg : t.cardHover,
                color: msg.sender === 'me' ? t.buttonText : t.text,
                fontSize: 14, lineHeight: 1.5, boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              }}>
                {msg.text}
                <div style={{ fontSize: 10, opacity: 0.6, marginTop: 4, textAlign: 'right' }}>{msg.time}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: '16px 20px', borderTop: `1px solid ${t.border}`, display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center',
            background: t.cardHover, border: `1px solid ${t.border}`, borderRadius: 16, padding: '4px 16px',
          }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Write your message..."
              style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: t.text, fontSize: 14, fontFamily: 'inherit', padding: '10px 0' }}
            />
            <span style={{ fontSize: 20, cursor: 'pointer' }}>😊</span>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={sendMessage}
            style={{
              width: 48, height: 48, borderRadius: '50%',
              background: t.buttonBg,
              border: 'none', color: t.buttonText, fontSize: 20,
              cursor: 'pointer', flexShrink: 0,
              boxShadow: `0 4px 16px ${t.accentSoft}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >➤</motion.button>
        </div>
      </div>
    </div>
  );
};

export default Matches;
