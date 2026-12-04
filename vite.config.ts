import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/estudio-silva-arquitectos/' : '/',
  plugins: [react()],
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
}));
