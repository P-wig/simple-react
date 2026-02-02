import React from 'react';
import './App.css';
import Projects from './components/Projects';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { HardwareProvider } from './components/HardwareContext';

const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HardwareProvider>
        <div className="App">
          <Projects />
        </div>
      </HardwareProvider>
    </ThemeProvider>
  );
}

export default App;
