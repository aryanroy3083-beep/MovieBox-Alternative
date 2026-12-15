import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The repository currently has no backend implementation.
// Do not proxy API requests to an assumed localhost service.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/hls.js')) return 'vendor-hls';
          if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'vendor-react';
        }
      }
    },
    chunkSizeWarningLimit: 600
  }
});
