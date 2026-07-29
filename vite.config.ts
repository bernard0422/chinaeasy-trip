import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/itineraries/v3': {
        target: 'https://n8n.bernard-demo.com',
        changeOrigin: true,
        rewrite: () => '/webhook/china-itinerary-v3',
      }
    }
  }
});
