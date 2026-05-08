import { createTheme } from '@mui/material/styles';

const MAROON = '#6B0000';
const MAROON_LIGHT = '#8B1A1A';
const MAROON_DARK = '#4A0000';

const theme = createTheme({
    palette: {
        primary: {
            main: MAROON,
            light: MAROON_LIGHT,
            dark: MAROON_DARK,
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#1A1A1A',
            light: '#555555',
            dark: '#000000',
            contrastText: '#FFFFFF',
        },
        action: {
            active: MAROON,
        },
        background: {
            default: '#FFFFFF',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#1A1A1A',
            secondary: '#555555',
        },
    },
    typography: {
        fontFamily: '"Poppins","Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            fontSize: '3.5rem',
            letterSpacing: '-0.02em',
            '@media (max-width:600px)': {
                fontSize: '2.5rem',
            },
        },
        h2: {
            fontWeight: 700,
            fontSize: '2.5rem',
        },
        h3: {
            fontWeight: 600,
            fontSize: '2rem',
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    padding: '10px 24px',
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                    },
                },
                sizeLarge: {
                    minHeight: 52,
                    padding: '12px 32px',
                    fontSize: '1rem',
                },
                containedPrimary: {
                    backgroundColor: MAROON,
                    color: '#FFFFFF',
                    '&:hover': {
                        backgroundColor: MAROON_LIGHT,
                    },
                },
                outlinedPrimary: {
                    borderColor: MAROON,
                    color: MAROON,
                    borderWidth: 2,
                    '&:hover': {
                        borderColor: MAROON_LIGHT,
                        borderWidth: 2,
                        backgroundColor: 'rgba(107, 0, 0, 0.05)',
                    },
                },
            },
        },
        MuiPaper: {
            defaultProps: {
                elevation: 0,
            },
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 600,
                },
            },
        },
    },
});

export default theme;
