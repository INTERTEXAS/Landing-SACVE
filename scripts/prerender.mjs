import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

const distHtmlPath = path.resolve('dist/index.html');
const html = fs.readFileSync(distHtmlPath, 'utf8');

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom'
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const appHtml = renderToString(React.createElement(App));
  const rendered = html.replace('<!--app-html-->', appHtml);
  fs.writeFileSync(distHtmlPath, rendered, 'utf8');
  console.log('prerender: injected React SSR markup into dist/index.html');
} finally {
  await vite.close();
}

