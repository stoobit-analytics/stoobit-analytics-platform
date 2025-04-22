import { createTheme } from '@mui/material/styles';
import { red } from '@mui/material/colors';

const theme = createTheme({
  cssVariables: true,
  typography: {
    fontFamily: `'Plus Jakarta Sans', sans-serif`,
  },
  palette: {
    primary: {
      main: '#0048FF',
    },
    secondary: {
      main: '#19857b',
    },
    error: {
      main: red.A400,
    },
  },
  components: {
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          color: 'black', // make all icons black by default
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        'input:-webkit-autofill': {
          boxShadow: '0 0 0 1000px white inset !important',
          WebkitBoxShadow: '0 0 0 1000px white inset !important',
          WebkitTextFillColor: '#000 !important',
          transition: 'background-color 5000s ease-in-out 0s',
        },
      },
    },
  },
});

export default theme;
