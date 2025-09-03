import React from 'react';
import TextField from '@mui/material/TextField';
import { createTheme, ThemeProvider } from '@mui/material/styles';
const theme = createTheme({
  palette: {
    primary: {
      main: '#53b3e2',
    },
    error: {
      main: '#f44336',
    },
    action: {
      hover: '#FFC107',
    },
  },
});
function CustomTextField({ label, id, name, type, required, autoComplete, color, variant, style }) {
  return (
    <ThemeProvider theme={theme}>
      <TextField
        label={label}
        id={id}
        name={name}
        type={type}
        style={style}
        required={required}
        autoComplete={autoComplete}
        variant={variant}
        color={color}
      />
    </ThemeProvider>
  );
}

export default CustomTextField;
