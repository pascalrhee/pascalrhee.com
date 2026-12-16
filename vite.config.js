import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: { plugins: [tailwindcss] },
  },
  build: {
    license: { fileName: 'licenses/dependencies.txt' },
    rolldownOptions: {
      input: ['index.html', 'about/index.html', 'projects/index.html'],
      output: {
        postBanner:
          '/* See /licenses/wii-portfolio.txt, /licenses/dependencies.txt, and /licenses/icon-artwork.txt. */',
      },
    },
  },
});
