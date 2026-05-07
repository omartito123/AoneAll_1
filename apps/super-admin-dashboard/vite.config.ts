import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@modules': path.resolve(__dirname, './src/modules'),
      '@core': path.resolve(__dirname, './src/core'),
      '@components': path.resolve(__dirname, './src/components'),
      '@aoneall/shared-types': path.resolve(__dirname, '../../packages/shared-types/src/index.ts'),
      '@aoneall/shared-utils': path.resolve(__dirname, '../../packages/shared-utils/src/index.ts'),
      '@aoneall/feature-flags': path.resolve(__dirname, '../../packages/feature-flags/src/index.ts'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/socket.io': {
        target: 'http://localhost:3013',
        ws: true,
      },
    },
  },
});
