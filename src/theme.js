import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0F172A', // Deep Navy
      light: '#1E293B',
      dark: '#020617',
      contrastText: '#F8FAFC',
    },
    secondary: {
      main: '#D4AF37', // Elegant Gold
      light: '#F3E5AB',
      dark: '#AA8A2E',
      contrastText: '#0F172A',
    },
    background: {
      default: '#FDFCF0', // Soft Ivory/Cream
      paper: '#FFFFFF', // Pure white for cards
    },
    text: {
      primary: '#1E293B',
      secondary: '#64748B',
    },
    action: {
      active: '#D4AF37',
    },
  },
  typography: {
    fontFamily: '"Outfit", "Inter", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
      color: '#0F172A',
    },
    h2: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
      color: '#0F172A',
    },
    h3: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      color: '#0F172A',
    },
    h4: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      color: '#0F172A',
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
      letterSpacing: '0.5px',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: '8px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          },
        },
        containedPrimary: {
          background: '#0F172A',
          color: '#FFFFFF',
          '&:hover': {
            background: '#1E293B',
          },
        },
        containedSecondary: {
          background: '#D4AF37',
          color: '#0F172A',
          fontWeight: 600,
          '&:hover': {
            background: '#C5A030',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
          border: '1px solid rgba(15, 23, 42, 0.05)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: '#0F172A',
          boxShadow: '0 1px 0 rgba(0,0,0,0.05)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#FFFFFF',
          borderRight: '1px solid rgba(0,0,0,0.05)',
        },
      },
    },
  },
});

export default theme;
