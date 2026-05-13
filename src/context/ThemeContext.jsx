import React, { createContext, useContext, useState } from 'react';

export const themes = {
  nebula: {
    name: 'Cosmic Nebula',
    emoji: '🌌',
    bg: '#05030A',
    aura1: '#6D28D9', // Deep Purple
    aura2: '#DB2777', // Pink
    aura3: '#2563EB', // Blue
    text: '#F8FAFC',
    textSub: 'rgba(248, 250, 252, 0.6)',
    accent: '#F472B6',
    border: 'rgba(255, 255, 255, 0.08)',
    borderActive: 'rgba(255, 255, 255, 0.2)',
  },
  obsidian: {
    name: 'Obsidian Gold',
    emoji: '🌑',
    bg: '#020202',
    aura1: '#D4AF37', // Gold
    aura2: '#B45309', // Amber
    aura3: '#000000', // Black
    text: '#FEF3C7',
    textSub: 'rgba(254, 243, 199, 0.5)',
    accent: '#FBBF24',
    border: 'rgba(212, 175, 55, 0.15)',
    borderActive: 'rgba(212, 175, 55, 0.4)',
  },
  abyss: {
    name: 'Ocean Abyss',
    emoji: '🌊',
    bg: '#000914',
    aura1: '#0284C7', // Light Blue
    aura2: '#0F766E', // Teal
    aura3: '#1E3A8A', // Deep Blue
    text: '#E0F2FE',
    textSub: 'rgba(224, 242, 254, 0.6)',
    accent: '#38BDF8',
    border: 'rgba(56, 189, 248, 0.1)',
    borderActive: 'rgba(56, 189, 248, 0.3)',
  },
  ethereal: {
    name: 'Ethereal Pearl',
    emoji: '✨',
    bg: '#FAFAFA',
    aura1: '#F472B6', // Soft Pink
    aura2: '#818CF8', // Soft Indigo
    aura3: '#34D399', // Soft Mint
    text: '#0F172A',
    textSub: 'rgba(15, 23, 42, 0.6)',
    accent: '#6366F1',
    border: 'rgba(0, 0, 0, 0.05)',
    borderActive: 'rgba(0, 0, 0, 0.15)',
  }
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('nebula');
  return (
    <ThemeContext.Provider value={{ theme: themes[currentTheme], currentTheme, setCurrentTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
