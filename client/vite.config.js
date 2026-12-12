import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// /api wali requests backend (port 5000) par jaati hain
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:5000' } },
});
