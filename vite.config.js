import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: { plugins: [tailwindcss] },
  },
  build: {
    rolldownOptions: {
      input: ['index.html', 'about/index.html', 'projects/index.html'],
    },
  },
});
