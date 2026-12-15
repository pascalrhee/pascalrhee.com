import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { defineConfig } from 'vite';
import App, { type Page } from './src/App.tsx';

const routes: Record<Page, string> = {
  home: resolve(import.meta.dirname, 'index.html'),
  career: resolve(import.meta.dirname, 'about/index.html'),
  projects: resolve(import.meta.dirname, 'projects/index.html'),
};

export default defineConfig({
  appType: 'mpa',
  plugins: [
    {
      name: 'render-portfolio-pages',
      transformIndexHtml(html, { filename }) {
        const page = (Object.keys(routes) as Page[]).find(
          (key) => routes[key] === filename,
        );
        if (!page) return html;
        return html.replace('<!--portfolio-->', () =>
          renderToStaticMarkup(createElement(App, { page })),
        );
      },
    },
  ],
  build: { rolldownOptions: { input: routes } },
});
