import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Importante para o Electron entender caminhos relativos
  root: './renderer',
  server: {
    host: true,
    port: 5173,
    strictPort: true,
  }
});