import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const kitScriptsPlugin = {
  name: 'inject-kit-scripts',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      const scripts = [
        '<script type="module" src="/assets/system.js"></script>',
        '<script type="module" src="/assets/motion/motion.js"></script>',
        '<script type="module" src="/assets/layout/layout.js"></script>',
        '<script type="module" src="/assets/diagrams/mount.js"></script>'
      ].join('\n');
      return html.replace('<!--kit-scripts-->', scripts);
    }
  }
};

export default defineConfig({
  plugins: [react(), kitScriptsPlugin],
  base: '/',
  optimizeDeps: {
    entries: ['index.html']
  },
  server: {
    watch: {
      ignored: ['**/.taste-skill/**', '**/shots/**']
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
