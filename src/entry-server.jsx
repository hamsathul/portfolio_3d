import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { paths, resolve, absolute } from './routes.js';
export const render = (pathname) => renderToString(<StrictMode><App pathname={pathname} /></StrictMode>);
