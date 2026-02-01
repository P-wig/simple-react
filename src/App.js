import React from 'react';
import './App.css';
import Projects from './components/Projects';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <Projects />
      </div>
    </ThemeProvider>
  );
}

export default App;
