import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/b612/latin-400.css';
import '@fontsource/b612/latin-700.css';
import './index.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = <StrictMode><App pathname={window.location.pathname} /></StrictMode>;

// Built pages arrive already rendered; the dev server sends an empty root.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
