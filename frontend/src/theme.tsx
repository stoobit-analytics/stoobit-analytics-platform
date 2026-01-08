import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-theme",
  },

  colorSchemes: {
    light: {
      palette: {
        mode: 'light',
        primary: { main: "#0048FF" },
        background: {
          paper: "#ebf1ff",
          default: "#f5f5f5"
        }
      },
    },
    dark: {
      palette: {
        mode: "dark",
        primary: { main: "#6B8CFF" },
        background: {
          paper: "#1e1e2f",
          default: "#121212"
        }
      },
    },
  },


  typography: {
    fontFamily: `'Plus Jakarta Sans', sans-serif`,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'input:-webkit-autofill': {
          WebkitBoxShadow: '0 0 0 1000px var(--mui-palette-background-paper) inset !important',
          WebkitTextFillColor: 'var(--mui-palette-text-primary) !important',
        },
      },
    },
  },
});

export default theme;
