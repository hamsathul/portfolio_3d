import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isPreview }) => ({
  plugins: [react()],
  // The build has a real file per page. Previewing as 'mpa' serves those instead of falling back to the home page.
  appType: isPreview ? 'mpa' : 'spa',
}));
