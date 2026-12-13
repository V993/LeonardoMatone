import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Bundled fonts: files only download when the configured font uses them.
import '@fontsource-variable/source-serif-4';
import '@fontsource-variable/source-serif-4/wght-italic.css';
import '@fontsource-variable/roboto';
import '@fontsource-variable/roboto/wght-italic.css';
import './styles.css';
import App from './App';
import { applyFont } from './content';

applyFont();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
